// Hi-Fi root app — top section nav + per-screen render

const { useState } = React;

const HI_FI_SCREENS = [
  { id: 's1', label: '대시보드',  sub: 'Dashboard',     Comp: () => window.HiFi_S1 },
  { id: 's2', label: '스튜디오',  sub: 'Studio Canvas', Comp: () => window.HiFi_S2 },
  { id: 's3', label: '인라인 편집', sub: 'Inline Edit',   Comp: () => window.HiFi_S3 },
  { id: 's4', label: '에이전트',  sub: 'Agent Picker',  Comp: () => window.HiFi_S4 },
  { id: 's5', label: '에셋',      sub: 'Asset Library', Comp: () => window.HiFi_S5 },
];

function HiFiApp() {
  const [active, setActive] = useState('s1');
  const screen = HI_FI_SCREENS.find(s => s.id === active);
  const Comp = screen.Comp();

  return (
    <div className="app">
      <header className="app-nav">
        <div className="app-nav__inner">
          <div className="app-nav__brand">
            <span style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 26, height: 26, background: 'var(--accent)', color: '#fff',
              borderRadius: 7, fontWeight: 700, fontSize: 14,
            }}>A</span>
            <strong>AXZ Studio</strong>
            <span className="badge">hi-fi</span>
          </div>
          <nav className="app-nav__tabs">
            {HI_FI_SCREENS.map((s, i) => (
              <button
                key={s.id}
                className={'app-nav__tab ' + (active === s.id ? 'app-nav__tab--active' : '')}
                onClick={() => setActive(s.id)}
              >
                <span className="app-nav__tab__num">{String(i + 1).padStart(2, '0')}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </nav>
          <div className="app-nav__right">
            <span>{screen.sub}</span>
          </div>
        </div>
      </header>
      <main className="app-main">
        {Comp ? <Comp /> : <div style={{padding: 40}}>로딩 중…</div>}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<HiFiApp />);
