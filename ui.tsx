import React, { useEffect, useState } from 'react';

export const slot = 'settings.section';
export const viewId = 'app-updater';
export const title = 'App Updates';

interface UpdateState {
  currentVersion: string;
  availableVersion?: string;
  phase: string;
  percent?: number;
  feedUrl: string;
  channel: 'stable' | 'beta';
  autoDownload: boolean;
  error?: string;
}

interface UpdaterBridge {
  getState: () => Promise<UpdateState>;
  onStatus: (cb: (s: UpdateState) => void) => () => void;
  updateConfig: (cfg: { feedUrl?: string; channel?: 'stable' | 'beta'; autoDownload?: boolean }) => Promise<UpdateState>;
  checkForUpdates: () => Promise<UpdateState>;
  downloadUpdate: () => Promise<{ ok: boolean; error?: string }>;
  quitAndInstall: () => Promise<{ ok: boolean; error?: string }>;
}

function getUpdater(): UpdaterBridge | undefined {
  return (window as unknown as { electron?: { updater?: UpdaterBridge } }).electron?.updater;
}

export default function AppUpdaterSettingsPanel(): JSX.Element {
  const [state, setState] = useState<UpdateState | null>(null);
  const [feedUrl, setFeedUrl] = useState('');
  const [channel, setChannel] = useState<'stable' | 'beta'>('stable');
  const [autoDownload, setAutoDownload] = useState(true);
  const [checking, setChecking] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const u = getUpdater();
    if (!u) return;
    const sync = (next: UpdateState): void => {
      setState(next);
      setFeedUrl(next.feedUrl || '');
      setChannel(next.channel || 'stable');
      setAutoDownload(next.autoDownload !== false);
    };
    void u.getState().then(sync).catch(() => undefined);
    return u.onStatus(sync);
  }, []);

  const handleSave = async (patch?: { feedUrl?: string; channel?: 'stable' | 'beta'; autoDownload?: boolean }): Promise<void> => {
    const u = getUpdater();
    if (!u) return;
    const next = await u.updateConfig({
      feedUrl: patch?.feedUrl ?? feedUrl,
      channel: patch?.channel ?? channel,
      autoDownload: patch?.autoDownload ?? autoDownload,
    });
    setState(next);
    setMsg('Update feed configuration saved.');
  };

  const handleCheck = async (): Promise<void> => {
    const u = getUpdater();
    if (!u) return;
    setChecking(true);
    setMsg('');
    try {
      const res = await u.checkForUpdates();
      setState(res);
      if (res.phase === 'available') setMsg(`Update v${res.availableVersion} is available.`);
      else if (res.phase === 'not-available') setMsg(`Ostro Cowork v${res.currentVersion} is up to date.`);
      else if (res.error) setMsg(res.error);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--ostro-surface, #16171c)', border: '1px solid var(--ostro-border, #282a36)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 12, color: 'var(--ostro-muted, #cbd5e1)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <div style={{ fontWeight: 700, color: 'var(--ostro-text, #fff)', fontSize: 13 }}>Desktop App Updates</div>
          <div style={{ fontSize: 11, color: 'var(--ostro-muted, #94a3b8)' }}>
            Current version: v{state?.currentVersion || '5.0.0'} · Status: {state?.phase || 'idle'}
          </div>
        </div>
        <button
          type="button"
          disabled={checking}
          onClick={() => void handleCheck()}
          style={{ backgroundColor: 'var(--ostro-elevated, #38bdf8)', color: '#082f49', border: 'none', borderRadius: 8, padding: '6px 12px', fontWeight: 700, fontSize: 11.5, cursor: checking ? 'wait' : 'pointer' }}
        >
          {checking ? 'Checking...' : 'Check for Updates'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}>
        <input
          type="text"
          value={feedUrl}
          onChange={(e) => setFeedUrl(e.target.value)}
          placeholder="Release feed URL (e.g. http://localhost:3100/api/releases)"
          style={{ backgroundColor: 'var(--ostro-surface, #101218)', border: '1px solid var(--ostro-border, #2e313e)', borderRadius: 8, padding: '7px 10px', color: 'var(--ostro-text, #fff)', fontSize: 11.5 }}
        />
        <select
          value={channel}
          onChange={(e) => {
            const c = e.target.value as 'stable' | 'beta';
            setChannel(c);
            void handleSave({ channel: c });
          }}
          style={{ backgroundColor: 'var(--ostro-surface, #101218)', border: '1px solid var(--ostro-border, #2e313e)', borderRadius: 8, padding: '7px 10px', color: 'var(--ostro-text, #fff)', fontSize: 11.5 }}
        >
          <option value="stable">stable</option>
          <option value="beta">beta</option>
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 11.5 }}>
          <input
            type="checkbox"
            checked={autoDownload}
            onChange={(e) => {
              setAutoDownload(e.target.checked);
              void handleSave({ autoDownload: e.target.checked });
            }}
          />
          <span>Auto-download verified updates</span>
        </label>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => void handleSave()}
            style={{ backgroundColor: 'var(--ostro-elevated, #242632)', color: 'var(--ostro-text, #e2e8f0)', border: '1px solid var(--ostro-border, #353847)', borderRadius: 8, padding: '6px 10px', fontSize: 11, cursor: 'pointer' }}
          >
            Save Feed
          </button>
          {state?.phase === 'available' && (
            <button
              type="button"
              onClick={() => void getUpdater()?.downloadUpdate()}
              style={{ backgroundColor: 'var(--ostro-surface, #10b981)', color: '#052e16', border: 'none', borderRadius: 8, padding: '6px 10px', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}
            >
              Download v{state.availableVersion}
            </button>
          )}
          {state?.phase === 'downloaded' && (
            <button
              type="button"
              onClick={() => void getUpdater()?.quitAndInstall()}
              style={{ backgroundColor: 'var(--ostro-surface, #10b981)', color: '#052e16', border: 'none', borderRadius: 8, padding: '6px 10px', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}
            >
              Restart &amp; Install
            </button>
          )}
        </div>
      </div>

      {msg && <div style={{ fontSize: 11, color: '#7dd3fc' }}>{msg}</div>}
    </div>
  );
}
