/**
 * Silent Background Auto-Updater (Zero UI / Zero Popups)
 *
 * - Native Android (Capacitor + @capgo/capacitor-updater):
 *   Checks GitHub Releases silently on launch & whenever the app returns to foreground.
 *   Uses direct release CDN assets (version.json + ota-bundle.zip) first to avoid
 *   GitHub API rate limits on mobile networks, with api.github.com as fallback.
 *   Stages via CapacitorUpdater.next() and applies via CapacitorUpdater.set() when
 *   backgrounded or safely on the Title Menu so updates apply without needing to
 *   force-close the app.
 *
 * - Production Web / Installed Home Screen App:
 *   Checks ./version.json silently (no-store) on launch & resume, clears old caches,
 *   and reloads automatically when safe (Title Menu) with a reload loop guard.
 */

interface CapgoBundleInfo {
  id: string;
  version: string;
}

interface CapgoPlugin {
  notifyAppReady: () => Promise<void>;
  current: () => Promise<{ bundle: CapgoBundleInfo; native: string }>;
  download: (options: { url: string; version: string }) => Promise<CapgoBundleInfo>;
  next?: (options: { id: string }) => Promise<void>;
  set: (options: { id: string }) => Promise<void>;
}

interface CapacitorWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
    Plugins?: {
      CapacitorUpdater?: CapgoPlugin;
    };
  };
}

// Short cooldown so returning users actually pick up new releases quickly
const AUTO_CHECK_COOLDOWN_MS = 2 * 60 * 1000;
const WEB_RELOAD_GUARD_KEY = 'picture_perfect_auto_reloaded_v2';
const NATIVE_APPLY_GUARD_KEY = 'picture_perfect_native_applied_v2';

const BUILD_APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__ ? __APP_VERSION__ : '1.0.0';

const BUILD_TIME: string =
  typeof __BUILD_TIME__ !== 'undefined' && __BUILD_TIME__ ? __BUILD_TIME__ : '';

const GITHUB_REPO: string =
  typeof __GITHUB_REPO__ !== 'undefined' ? __GITHUB_REPO__.trim() : '';

function normalizeVersion(raw: string): string {
  return raw.trim().replace(/^v/i, '');
}

function compareVersions(remoteRaw: string, currentRaw: string): number {
  const rNorm = normalizeVersion(remoteRaw);
  const cNorm = normalizeVersion(currentRaw);
  if (rNorm === cNorm) return 0;

  const rParts = rNorm.split(/[^0-9]+/).filter(Boolean).map(Number);
  const cParts = cNorm.split(/[^0-9]+/).filter(Boolean).map(Number);
  const maxLen = Math.max(rParts.length, cParts.length);

  for (let i = 0; i < maxLen; i++) {
    const rv = rParts[i] ?? 0;
    const cv = cParts[i] ?? 0;
    if (rv !== cv) return rv - cv;
  }
  return 0;
}

function isNewerBuild(
  remoteVersion: string,
  remoteBuildTime: string | undefined,
  currentVersion: string,
  currentBuildTime: string
): boolean {
  const delta = compareVersions(remoteVersion, currentVersion);
  if (delta > 0) return true;
  if (
    delta === 0 &&
    remoteBuildTime &&
    currentBuildTime &&
    remoteBuildTime !== currentBuildTime
  ) {
    const remoteMs = new Date(remoteBuildTime).getTime();
    const currentMs = new Date(currentBuildTime).getTime();
    return Number.isFinite(remoteMs) && Number.isFinite(currentMs) && remoteMs > currentMs + 5000;
  }
  return false;
}

function getCapgoPlugin(): CapgoPlugin | null {
  if (typeof window === 'undefined') return null;
  const cap = (window as CapacitorWindow).Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  return cap.Plugins?.CapacitorUpdater ?? null;
}

function isNativeCapacitor(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as CapacitorWindow).Capacitor?.isNativePlatform?.());
}

class SilentAutoUpdater {
  private initialized = false;
  private checking = false;
  private lastSuccessCheckMs = 0;
  private activeVersion: string = BUILD_APP_VERSION;
  private stagedNativeBundleId: string | null = null;
  private stagedNativeVersion: string | null = null;
  private pendingWebKey: string | null = null;
  private safeToReload = true;

  public setSafeToReload(safe: boolean): void {
    this.safeToReload = safe;
    if (!safe) return;

    if (this.pendingWebKey) {
      void this.applyPendingWebReload();
    } else if (this.stagedNativeBundleId) {
      void this.applyStagedNativeBundle();
    }
  }

  public async init(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;

    const capgo = getCapgoPlugin();
    if (capgo) {
      try {
        await capgo.notifyAppReady();
        const cur = await capgo.current();
        if (cur?.bundle?.version && cur.bundle.version !== 'builtin') {
          this.activeVersion = normalizeVersion(cur.bundle.version);
        }
      } catch {
        // Non-fatal on builtin bundle
      }
    }

    // Never run auto-update checks during local Vite development
    if (!import.meta.env.PROD && !isNativeCapacitor()) {
      return;
    }

    // Check shortly after launch (fast on web, brief delay on native so first frame paints cleanly)
    const initialDelay = isNativeCapacitor() ? 1500 : 400;
    window.setTimeout(() => {
      void this.checkAndStageUpdate(true);
    }, initialDelay);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        if (this.stagedNativeBundleId) {
          void this.applyStagedNativeBundle();
        }
      } else if (document.visibilityState === 'visible') {
        if (this.pendingWebKey && this.safeToReload) {
          void this.applyPendingWebReload();
        } else if (this.stagedNativeBundleId && this.safeToReload) {
          void this.applyStagedNativeBundle();
        } else {
          void this.checkAndStageUpdate(false);
        }
      }
    });
  }

  private async applyStagedNativeBundle(): Promise<void> {
    const id = this.stagedNativeBundleId;
    const version = this.stagedNativeVersion;
    if (!id) return;

    const plugin = getCapgoPlugin();
    if (!plugin) return;

    const guardKey = `${version ?? ''}@${id}`;
    try {
      if (sessionStorage.getItem(NATIVE_APPLY_GUARD_KEY) === guardKey) {
        return;
      }
      sessionStorage.setItem(NATIVE_APPLY_GUARD_KEY, guardKey);
    } catch {
      // Ignore storage errors
    }

    this.stagedNativeBundleId = null;
    try {
      await plugin.set({ id });
    } catch {
      // Restore id so it can retry on next background/resume if set() failed
      this.stagedNativeBundleId = id;
    }
  }

  private async checkAndStageUpdate(force: boolean): Promise<void> {
    if (this.checking) return;
    const now = Date.now();
    if (!force && this.lastSuccessCheckMs > 0 && now - this.lastSuccessCheckMs < AUTO_CHECK_COOLDOWN_MS) {
      return;
    }

    this.checking = true;
    try {
      const capgo = getCapgoPlugin();
      let succeeded = false;

      if (capgo) {
        succeeded = await this.checkNativeGitHubUpdate(capgo);
      } else if (!isNativeCapacitor() && import.meta.env.PROD) {
        succeeded = await this.checkWebVersionJson();
      }

      // Only start cooldown when the remote check actually succeeded (never lock out after offline failure)
      if (succeeded) {
        this.lastSuccessCheckMs = Date.now();
      }
    } catch {
      // Completely silent on network/offline failures
    } finally {
      this.checking = false;
    }
  }

  private async resolveLatestGitHubRelease(): Promise<{
    version: string;
    buildTime?: string;
    zipUrl: string;
  } | null> {
    if (!GITHUB_REPO) return null;

    // 1. Direct GitHub Release CDN manifest (zero API rate limit on mobile CGNAT!)
    try {
      const manifestUrl = `https://github.com/${GITHUB_REPO}/releases/latest/download/version.json?t=${Date.now()}`;
      const res = await fetch(manifestUrl, { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { version?: string; buildTime?: string };
        const version = normalizeVersion(data.version || '');
        if (version) {
          return {
            version,
            buildTime: data.buildTime,
            zipUrl: `https://github.com/${GITHUB_REPO}/releases/latest/download/ota-bundle.zip?t=${Date.now()}`,
          };
        }
      }
    } catch {
      // Fall through to GitHub REST API fallback for older releases
    }

    // 2. Fallback to GitHub Releases REST API
    const apiRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
    });
    if (!apiRes.ok) return null;

    const apiData = (await apiRes.json()) as {
      tag_name?: string;
      name?: string;
      published_at?: string;
      assets?: Array<{ name?: string; browser_download_url?: string }>;
    };

    const version = normalizeVersion(apiData.tag_name || apiData.name || '');
    const zipAsset = (apiData.assets ?? []).find((a) => /ota[-_]?bundle\.zip$/i.test(a.name ?? ''));
    if (!version || !zipAsset?.browser_download_url) return null;

    return {
      version,
      buildTime: apiData.published_at,
      zipUrl: zipAsset.browser_download_url,
    };
  }

  private async checkNativeGitHubUpdate(capgo: CapgoPlugin): Promise<boolean> {
    if (!GITHUB_REPO) return false;

    const latest = await this.resolveLatestGitHubRelease();
    if (!latest) return false;

    if (!isNewerBuild(latest.version, latest.buildTime, this.activeVersion, BUILD_TIME)) {
      return true;
    }
    if (this.stagedNativeVersion === latest.version) {
      return true;
    }

    const bundle = await capgo.download({
      url: latest.zipUrl,
      version: latest.version,
    });

    this.stagedNativeVersion = latest.version;
    this.stagedNativeBundleId = bundle.id;

    // Stage via next() as a backup for cold launches
    if (capgo.next) {
      try {
        await capgo.next({ id: bundle.id });
      } catch {
        // Non-fatal; applyStagedNativeBundle will call set()
      }
    }

    // Apply immediately if currently on the safe Title Menu or already backgrounded
    if (this.safeToReload || document.visibilityState === 'hidden') {
      await this.applyStagedNativeBundle();
    }

    return true;
  }

  private async checkWebVersionJson(): Promise<boolean> {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return false;

    const data = (await res.json()) as { version?: string; buildTime?: string };
    const remoteVersion = normalizeVersion(data.version || '');
    if (!remoteVersion) return false;

    if (!isNewerBuild(remoteVersion, data.buildTime, this.activeVersion, BUILD_TIME)) {
      return true;
    }

    const releaseKey = `${remoteVersion}@${data.buildTime ?? ''}`;
    try {
      if (sessionStorage.getItem(WEB_RELOAD_GUARD_KEY) === releaseKey) {
        return true;
      }
    } catch {
      // Ignore storage errors
    }

    this.pendingWebKey = releaseKey;
    if (this.safeToReload) {
      await this.applyPendingWebReload();
    }

    return true;
  }

  private async applyPendingWebReload(): Promise<void> {
    const key = this.pendingWebKey;
    if (!key) return;
    this.pendingWebKey = null;

    try {
      sessionStorage.setItem(WEB_RELOAD_GUARD_KEY, key);
    } catch {
      // Ignore storage errors
    }

    try {
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // Ignore cache API errors
    }

    window.location.reload();
  }
}

export const autoUpdater = new SilentAutoUpdater();
