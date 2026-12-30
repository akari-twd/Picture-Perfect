/**
 * Silent Background Auto-Updater (Zero UI / Zero Popups)
 *
 * - Native Android (Capacitor + @capgo/capacitor-updater):
 *   Silently checks GitHub Releases on launch & resume (30-min cooldown).
 *   When a strictly newer release with ota-bundle.zip exists, downloads it in the
 *   background and stages it via CapacitorUpdater.next() so it applies seamlessly
 *   on the next app launch/resume without interrupting gameplay.
 *
 * - Production Web:
 *   Silently checks ./version.json (30-min cooldown, production only).
 *   When a genuinely newer build is deployed, clears caches and reloads silently
 *   only when safe (on the Title Screen or when returning to the tab) with a
 *   loop guard so it never interrupts a puzzle or reloads repeatedly.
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

const AUTO_CHECK_COOLDOWN_MS = 30 * 60 * 1000;
const WEB_RELOAD_GUARD_KEY = 'picture_perfect_auto_reloaded_v1';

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
  private lastCheckMs = 0;
  private activeVersion: string = BUILD_APP_VERSION;
  private stagedNativeBundleId: string | null = null;
  private stagedNativeVersion: string | null = null;
  private pendingWebKey: string | null = null;
  private safeToReloadWeb = true;

  public setSafeToReload(safe: boolean): void {
    this.safeToReloadWeb = safe;
    if (safe && this.pendingWebKey) {
      void this.applyPendingWebReload();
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

    // Silent background check shortly after launch
    window.setTimeout(() => {
      void this.checkAndStageUpdate();
    }, 5000);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && this.stagedNativeBundleId) {
        // If CapacitorUpdater.next wasn't available, apply silently while app is in background
        const plugin = getCapgoPlugin();
        if (plugin && !plugin.next) {
          const id = this.stagedNativeBundleId;
          this.stagedNativeBundleId = null;
          void plugin.set({ id }).catch(() => {});
        }
      } else if (document.visibilityState === 'visible') {
        if (this.pendingWebKey && this.safeToReloadWeb) {
          void this.applyPendingWebReload();
        } else {
          void this.checkAndStageUpdate();
        }
      }
    });
  }

  private async checkAndStageUpdate(): Promise<void> {
    if (this.checking) return;
    const now = Date.now();
    if (now - this.lastCheckMs < AUTO_CHECK_COOLDOWN_MS) return;

    this.checking = true;
    this.lastCheckMs = now;

    try {
      const capgo = getCapgoPlugin();
      if (capgo) {
        await this.checkNativeGitHubUpdate(capgo);
      } else if (!isNativeCapacitor() && import.meta.env.PROD) {
        await this.checkWebVersionJson();
      }
    } catch {
      // Completely silent on network/offline failures
    } finally {
      this.checking = false;
    }
  }

  private async checkNativeGitHubUpdate(capgo: CapgoPlugin): Promise<void> {
    if (!GITHUB_REPO) return;

    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
    });
    if (!res.ok) return;

    const data = (await res.json()) as {
      tag_name?: string;
      name?: string;
      assets?: Array<{ name?: string; browser_download_url?: string }>;
    };

    const remoteVersion = normalizeVersion(data.tag_name || data.name || '');
    if (!remoteVersion) return;

    // Strictly require a newer semver/build version and an ota-bundle.zip asset
    if (compareVersions(remoteVersion, this.activeVersion) <= 0) return;
    if (this.stagedNativeVersion === remoteVersion) return;

    const zipAsset = (data.assets ?? []).find((a) => /ota[-_]?bundle\.zip$/i.test(a.name ?? ''));
    if (!zipAsset?.browser_download_url) return;

    const bundle = await capgo.download({
      url: zipAsset.browser_download_url,
      version: remoteVersion,
    });

    this.stagedNativeVersion = remoteVersion;

    if (capgo.next) {
      // Stages seamlessly for next app launch without interrupting the active game
      await capgo.next({ id: bundle.id });
    } else {
      this.stagedNativeBundleId = bundle.id;
    }
  }

  private async checkWebVersionJson(): Promise<void> {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;

    const data = (await res.json()) as { version?: string; buildTime?: string };
    const remoteVersion = normalizeVersion(data.version || '');
    if (!remoteVersion) return;

    const delta = compareVersions(remoteVersion, this.activeVersion);
    const isNewerBuildTime =
      delta === 0 &&
      Boolean(data.buildTime) &&
      Boolean(BUILD_TIME) &&
      data.buildTime !== BUILD_TIME &&
      new Date(data.buildTime!).getTime() > new Date(BUILD_TIME).getTime() + 5000;

    if (delta <= 0 && !isNewerBuildTime) return;

    const releaseKey = `${remoteVersion}@${data.buildTime ?? ''}`;
    try {
      if (sessionStorage.getItem(WEB_RELOAD_GUARD_KEY) === releaseKey) {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    this.pendingWebKey = releaseKey;
    if (this.safeToReloadWeb) {
      await this.applyPendingWebReload();
    }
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
