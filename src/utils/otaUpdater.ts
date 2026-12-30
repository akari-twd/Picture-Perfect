/**
 * Over-The-Air (OTA) Update Engine for Picture Perfect
 *
 * Works seamlessly across both:
 * 1. Native Android APK (Capacitor + @capgo/capacitor-updater):
 *    - Checks GitHub Releases API (CORS-safe) or a custom ota-manifest.json URL
 *    - Downloads ota-bundle.zip natively with progress events
 *    - Hot-swaps the app bundle via CapacitorUpdater.set() without reinstalling the APK
 * 2. Web / PWA / Live-URL Capacitor:
 *    - Registers /sw.js and compares live /version.json against the running build
 *    - Clears stale caches, activates the updated service worker, and reloads cleanly
 *    - Preserves all localStorage game & story progress
 */

export interface OtaReleaseInfo {
  version: string;
  buildTime?: string;
  notes?: string;
  bundleUrl?: string;
  apkUrl?: string;
  source: 'native-ota' | 'web-ota';
}

export type OtaStatus =
  | 'idle'
  | 'checking'
  | 'up-to-date'
  | 'available'
  | 'downloading'
  | 'installing'
  | 'error';

export interface OtaState {
  currentVersion: string;
  buildTime: string;
  platform: 'capacitor-android' | 'web';
  status: OtaStatus;
  progress: number; // 0..100
  availableRelease: OtaReleaseInfo | null;
  lastCheckedAt: string | null;
  message: string | null;
  customSource: string;
}

interface CapgoBundleInfo {
  id: string;
  version: string;
}

interface CapgoPlugin {
  notifyAppReady: () => Promise<void>;
  current: () => Promise<{ bundle: CapgoBundleInfo; native: string }>;
  download: (options: { url: string; version: string }) => Promise<CapgoBundleInfo>;
  set: (options: { id: string }) => Promise<void>;
  reset?: () => Promise<void>;
  addListener?: (
    eventName: 'download',
    listenerFunc: (info: { percent: number }) => void
  ) => Promise<{ remove: () => Promise<void> }>;
}

interface CapacitorWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
    getPlatform?: () => string;
    Plugins?: {
      CapacitorUpdater?: CapgoPlugin;
    };
  };
}

const CUSTOM_SOURCE_STORAGE_KEY = 'picture_perfect_ota_source_v1';
const DISMISSED_RELEASE_STORAGE_KEY = 'picture_perfect_ota_dismissed_v1';
const AUTO_CHECK_COOLDOWN_MS = 30 * 60 * 1000; // Check silently at most once every 30 minutes

export const BUILD_APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__ ? __APP_VERSION__ : '1.0.0';

export const BUILD_TIME: string =
  typeof __BUILD_TIME__ !== 'undefined' && __BUILD_TIME__ ? __BUILD_TIME__ : '';

const DEFAULT_OTA_MANIFEST_URL: string =
  typeof __OTA_MANIFEST_URL__ !== 'undefined' ? __OTA_MANIFEST_URL__ : '';

const DEFAULT_GITHUB_REPO: string =
  typeof __GITHUB_REPO__ !== 'undefined' ? __GITHUB_REPO__ : '';

function getCapgoPlugin(): CapgoPlugin | null {
  if (typeof window === 'undefined') return null;
  const cap = (window as CapacitorWindow).Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  return cap.Plugins?.CapacitorUpdater ?? null;
}

export function isNativeCapacitor(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as CapacitorWindow).Capacitor?.isNativePlatform?.());
}

export function getSavedOtaSource(): string {
  try {
    return localStorage.getItem(CUSTOM_SOURCE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setSavedOtaSource(source: string): void {
  try {
    const trimmed = source.trim();
    if (trimmed) {
      localStorage.setItem(CUSTOM_SOURCE_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(CUSTOM_SOURCE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getEffectiveOtaSource(customSource?: string): string {
  const custom = (customSource ?? getSavedOtaSource()).trim();
  if (custom) return custom;
  if (DEFAULT_OTA_MANIFEST_URL.trim()) return DEFAULT_OTA_MANIFEST_URL.trim();
  if (DEFAULT_GITHUB_REPO.trim()) return DEFAULT_GITHUB_REPO.trim();
  return '';
}

export function getReleaseKey(release: OtaReleaseInfo | null): string {
  if (!release) return '';
  return `${normalizeVersion(release.version)}@${release.buildTime ?? ''}`;
}

export function getDismissedReleaseKey(): string {
  try {
    return localStorage.getItem(DISMISSED_RELEASE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setDismissedReleaseKey(key: string): void {
  try {
    if (key) {
      localStorage.setItem(DISMISSED_RELEASE_STORAGE_KEY, key);
    } else {
      localStorage.removeItem(DISMISSED_RELEASE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function normalizeVersion(raw: string): string {
  return raw.trim().replace(/^v/i, '');
}

/**
 * Compares two version strings like "1.0.42" vs "1.0.41".
 * Returns > 0 if remote > current, 0 if equal, < 0 if remote < current.
 */
export function compareVersions(remoteRaw: string, currentRaw: string): number {
  const rNorm = normalizeVersion(remoteRaw);
  const cNorm = normalizeVersion(currentRaw);
  if (rNorm === cNorm) return 0;

  const rParts = rNorm.split(/[^0-9]+/).filter(Boolean).map(Number);
  const cParts = cNorm.split(/[^0-9]+/).filter(Boolean).map(Number);
  const maxLen = Math.max(rParts.length, cParts.length);

  if (maxLen > 0) {
    for (let i = 0; i < maxLen; i++) {
      const rv = rParts[i] ?? 0;
      const cv = cParts[i] ?? 0;
      if (rv !== cv) return rv - cv;
    }
  }
  return rNorm !== cNorm ? 1 : 0;
}

function parseGitHubRepoSlug(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/i);
  if (match?.[1]) {
    return match[1].replace(/\.git$/i, '');
  }
  return null;
}

async function fetchFromGitHubRelease(repoSlug: string): Promise<OtaReleaseInfo> {
  const apiUrl = `https://api.github.com/repos/${repoSlug}/releases/latest`;
  const res = await fetch(apiUrl, {
    headers: { Accept: 'application/vnd.github+json' },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Could not reach GitHub releases (${res.status})`);
  }
  const data = (await res.json()) as {
    tag_name?: string;
    name?: string;
    body?: string;
    published_at?: string;
    assets?: Array<{ name?: string; browser_download_url?: string }>;
  };

  const version = normalizeVersion(data.tag_name || data.name || '');
  if (!version) {
    throw new Error('Latest GitHub release has no version tag');
  }

  const assets = data.assets ?? [];
  const otaZipAsset = assets.find((a) => /ota[-_]?bundle\.zip$/i.test(a.name ?? ''));
  const apkAsset = assets.find((a) => /\.apk$/i.test(a.name ?? ''));

  return {
    version,
    buildTime: data.published_at,
    notes: data.body?.trim().slice(0, 220) || `Release v${version}`,
    bundleUrl: otaZipAsset?.browser_download_url,
    apkUrl: apkAsset?.browser_download_url,
    source: isNativeCapacitor() ? 'native-ota' : 'web-ota',
  };
}

async function fetchFromJsonManifest(url: string): Promise<OtaReleaseInfo> {
  const separator = url.includes('?') ? '&' : '?';
  const res = await fetch(`${url}${separator}t=${Date.now()}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Update manifest unavailable (${res.status})`);
  }
  const data = (await res.json()) as {
    version?: string;
    buildTime?: string;
    notes?: string;
    url?: string;
    bundleUrl?: string;
    apkUrl?: string;
  };
  const version = normalizeVersion(data.version || '');
  if (!version) {
    throw new Error('Manifest is missing a version field');
  }
  return {
    version,
    buildTime: data.buildTime,
    notes: data.notes,
    bundleUrl: data.bundleUrl || data.url,
    apkUrl: data.apkUrl,
    source: isNativeCapacitor() ? 'native-ota' : 'web-ota',
  };
}

class OtaUpdaterManager {
  private initialized = false;
  private swRegistration: ServiceWorkerRegistration | null = null;
  private activeBundleVersion: string = BUILD_APP_VERSION;
  private lastAutoCheckTimestamp = 0;
  private state: OtaState = {
    currentVersion: BUILD_APP_VERSION,
    buildTime: BUILD_TIME,
    platform: isNativeCapacitor() ? 'capacitor-android' : 'web',
    status: 'idle',
    progress: 0,
    availableRelease: null,
    lastCheckedAt: null,
    message: null,
    customSource: getSavedOtaSource(),
  };
  private listeners = new Set<(state: OtaState) => void>();

  public getState(): OtaState {
    return this.state;
  }

  public subscribe(listener: (state: OtaState) => void): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private patch(partial: Partial<OtaState>): void {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((fn) => fn(this.state));
  }

  /**
   * Must be called once on app boot:
   * - Calls CapacitorUpdater.notifyAppReady() on native Android so OTA updates persist
   * - Registers /sw.js in production web environments
   * - Performs a quiet background check on startup & when returning to the app
   */
  public async init(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;

    const capgo = getCapgoPlugin();
    if (capgo) {
      try {
        await capgo.notifyAppReady();
        const cur = await capgo.current();
        if (cur?.bundle?.version && cur.bundle.version !== 'builtin') {
          this.activeBundleVersion = normalizeVersion(cur.bundle.version);
          this.patch({
            currentVersion: this.activeBundleVersion,
            platform: 'capacitor-android',
          });
        }
      } catch {
        // Non-fatal if plugin reports builtin bundle
      }
    } else if (
      typeof navigator !== 'undefined' &&
      'serviceWorker' in navigator &&
      import.meta.env.PROD
    ) {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
        this.swRegistration = reg;
      } catch {
        // Service worker registration may be restricted in some preview iframes
      }
    }

    // Only run silent background checks in production builds (or if a custom OTA feed was set).
    // Never spam checks every minute — respect a 30-minute cooldown between background checks.
    const shouldAutoCheck = () =>
      import.meta.env.PROD || Boolean(getEffectiveOtaSource(this.state.customSource));

    if (shouldAutoCheck()) {
      window.setTimeout(() => {
        void this.checkForUpdates(true);
      }, 4500);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && shouldAutoCheck()) {
        void this.checkForUpdates(true);
      }
    });
  }

  public setCustomSource(source: string): void {
    setSavedOtaSource(source);
    this.patch({
      customSource: source.trim(),
      message: source.trim()
        ? 'OTA feed saved. Tap Check for Updates to test it.'
        : 'Reset to default OTA source.',
    });
  }

  public async checkForUpdates(silent = false): Promise<boolean> {
    if (this.state.status === 'downloading' || this.state.status === 'installing') {
      return false;
    }

    // Enforce cooldown on silent background checks so we never nag or spam network calls
    const nowMs = Date.now();
    if (silent && nowMs - this.lastAutoCheckTimestamp < AUTO_CHECK_COOLDOWN_MS) {
      return false;
    }
    if (silent) {
      this.lastAutoCheckTimestamp = nowMs;
    }

    if (!silent) {
      this.patch({ status: 'checking', message: 'Checking for OTA updates…', progress: 0 });
    }

    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    try {
      const effectiveSource = getEffectiveOtaSource(this.state.customSource);
      let remote: OtaReleaseInfo | null = null;
      let checkedLocalVersionJson = false;

      if (effectiveSource) {
        const ghSlug = parseGitHubRepoSlug(effectiveSource);
        if (ghSlug && !effectiveSource.endsWith('.json')) {
          remote = await fetchFromGitHubRelease(ghSlug);
        } else {
          remote = await fetchFromJsonManifest(effectiveSource);
        }
      } else if (!isNativeCapacitor()) {
        // Web/PWA fallback: check live ./version.json on the current server
        checkedLocalVersionJson = true;
        remote = await fetchFromJsonManifest('./version.json');
      } else {
        if (!silent) {
          this.patch({
            status: 'up-to-date',
            lastCheckedAt: nowLabel,
            message:
              'Running bundled build. Set a GitHub repo (owner/repo) or manifest URL below for custom OTA feeds.',
          });
        }
        return false;
      }

      if (this.swRegistration) {
        this.swRegistration.update().catch(() => {});
      }

      const versionDelta = compareVersions(remote.version, this.activeBundleVersion);
      // Only compare buildTime for same-version production web deployments via ./version.json.
      // Never compare GitHub release published_at against BUILD_TIME (published_at is always a few
      // minutes later than the APK build timestamp for the exact same release!).
      const isNewerWebBuild =
        checkedLocalVersionJson &&
        import.meta.env.PROD &&
        versionDelta === 0 &&
        Boolean(remote.buildTime) &&
        Boolean(BUILD_TIME) &&
        remote.buildTime !== BUILD_TIME &&
        new Date(remote.buildTime!).getTime() > new Date(BUILD_TIME).getTime() + 5000;

      // On native Android, only treat as an actionable OTA update if an ota-bundle.zip exists
      const canInstallOnCurrentPlatform = !isNativeCapacitor() || Boolean(remote.bundleUrl);
      const isNewer = (versionDelta > 0 || isNewerWebBuild) && canInstallOnCurrentPlatform;

      if (isNewer) {
        this.patch({
          status: 'available',
          availableRelease: remote,
          lastCheckedAt: nowLabel,
          message: `Version v${remote.version} is ready to install over the air!`,
        });
        return true;
      }

      if (!silent) {
        this.patch({
          status: 'up-to-date',
          availableRelease: null,
          lastCheckedAt: nowLabel,
          message: `You're on the latest version (v${this.activeBundleVersion}).`,
        });
      } else {
        this.patch({
          status: this.state.status === 'available' ? 'up-to-date' : this.state.status,
          availableRelease: null,
          lastCheckedAt: nowLabel,
        });
      }
      return false;
    } catch (err) {
      if (!silent) {
        const reason = err instanceof Error ? err.message : 'Unable to reach update server';
        this.patch({
          status: 'error',
          lastCheckedAt: nowLabel,
          message: `${reason}. Check your internet connection and try again.`,
        });
      }
      return false;
    }
  }

  public async applyUpdate(): Promise<void> {
    const release = this.state.availableRelease;
    const capgo = getCapgoPlugin();

    // Native Android OTA live bundle swap
    if (capgo && release?.bundleUrl) {
      let listenerHandle: { remove: () => Promise<void> } | null = null;
      try {
        this.patch({
          status: 'downloading',
          progress: 5,
          message: `Downloading v${release.version} over the air…`,
        });

        if (capgo.addListener) {
          listenerHandle = await capgo.addListener('download', (info) => {
            const pct = Math.max(5, Math.min(98, Math.round(info.percent ?? 0)));
            this.patch({
              status: 'downloading',
              progress: pct,
              message: `Downloading v${release.version} (${pct}%)…`,
            });
          });
        }

        const bundle = await capgo.download({
          url: release.bundleUrl,
          version: release.version,
        });

        this.patch({
          status: 'installing',
          progress: 100,
          message: `Installing v${release.version}…`,
        });

        await capgo.set({ id: bundle.id });
        // CapacitorUpdater.set automatically reloads the WebView into the new bundle!
        return;
      } catch (err) {
        const reason = err instanceof Error ? err.message : 'Download failed';
        this.patch({
          status: 'error',
          progress: 0,
          message: `OTA install failed: ${reason}.`,
        });
      } finally {
        if (listenerHandle) {
          await listenerHandle.remove().catch(() => {});
        }
      }
      return;
    }

    // Web / PWA / Live-URL OTA reload (preserves localStorage!)
    try {
      this.patch({
        status: 'installing',
        progress: 90,
        message: 'Applying latest update…',
      });

      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }

      if (this.swRegistration?.waiting) {
        this.swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      } else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }

      window.setTimeout(() => {
        window.location.reload();
      }, 250);
    } catch {
      window.location.reload();
    }
  }
}

export const otaUpdater = new OtaUpdaterManager();
