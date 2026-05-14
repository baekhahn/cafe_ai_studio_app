// Main app shell — tabs, tweaks panel, and lays out all 4 variations per screen

const { useState, useEffect } = React;

const SCREENS = [
  { id: 's1', label: '프로젝트 대시보드', sub: 'Project Dashboard', mod: () => window.S1, keys: ['S1_SidebarGrid','S1_TopNavList','S1_CommandFirst','S1_DenseTable'] },
  { id: 's2', label: '스튜디오 캔버스',   sub: 'Studio Canvas',     mod: () => window.S2, keys: ['S2_SplitChat','S2_ChatDrawer','S2_BottomDock','S2_FloatingChat'] },
  { id: 's3', label: 'AI 채팅 인터페이스', sub: 'AI Chat',           mod: () => window.S3, keys: ['S3_QuizChat','S3_InlineContext','S3_Palette','S3_Journal'] },
  { id: 's4', label: '모델 / 에이전트',    sub: 'Model & Agent',     mod: () => window.S4, keys: ['S4_ModalCards','S4_SidebarList','S4_InlineSwitcher','S4_Persona'] },
  { id: 's5', label: '에셋 라이브러리',    sub: 'Asset Library',     mod: () => window.S5, keys: ['S5_FullPage','S5_Drawer','S5_ModalPicker','S5_InlineBrowser'] },
];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "annotations": true,
  "sketchiness": "clean",
  "accent": "#c2410c"
}/*EDITMODE-END*/;

function App() {
  const [active, setActive] = useState('s1');
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.dataset.sketchiness = t.sketchiness;
    document.documentElement.dataset.density = t.density;
  }, [t.accent, t.sketchiness, t.density]);

  const screen = SCREENS.find(s => s.id === active);
  const mod = screen.mod();
  const showAnno = t.annotations;

  return (
    <div className="app">
      {/* header strip */}
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__mark">◆</span>
          <div>
            <div className="app-header__title">AXZ AI 스튜디오 · 와이어프레임 탐색</div>
            <div className="app-header__sub">티스토리 AI 스튜디오 v2 — 에디터 UI 옵션 (20종)</div>
          </div>
        </div>
        <div className="app-header__legend">
          <span className="dot dot--ink"></span> 확정 요소
          <span className="dot dot--accent"></span> 주석 / 의도
          <span className="dot dot--dashed"></span> 검토 필요
        </div>
      </header>

      {/* tab nav */}
      <nav className="tabs" role="tablist">
        {SCREENS.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={active === s.id}
            className={'tab ' + (active === s.id ? 'tab--active' : '')}
            onClick={() => setActive(s.id)}
          >
            <span className="tab__num">{i + 1}</span>
            <span className="tab__label">{s.label}</span>
            <span className="tab__sub">{s.sub}</span>
          </button>
        ))}
      </nav>

      {/* row of artboards */}
      <main className="canvas">
        <div className="canvas__inner" data-density={t.density}>
          {screen.keys.map((k, i) => {
            const Comp = mod && mod[k];
            return Comp ? <Comp key={k} showAnno={showAnno} /> : <div key={k} style={{padding:20}}>loading…</div>;
          })}
        </div>
        <div className="canvas__legend">
          ←→ 좌우로 스크롤해 4개 시안을 비교하세요. 각 시안은 같은 토큰(색·폰트·간격)에 다른 IA를 얹은 것입니다.
        </div>
      </main>

      <TweaksPanel title="와이어프레임 옵션">
        <TweakSection label="레이아웃">
          <TweakRadio
            label="밀도"
            value={t.density}
            onChange={v => setTweak('density', v)}
            options={[
              { value: 'compact', label: '컴팩트' },
              { value: 'comfortable', label: '기본' },
              { value: 'spacious', label: '여유' },
            ]}
          />
        </TweakSection>
        <TweakSection label="표현">
          <TweakRadio
            label="스케치 강도"
            value={t.sketchiness}
            onChange={v => setTweak('sketchiness', v)}
            options={[
              { value: 'clean', label: '클린' },
              { value: 'sketch', label: '스케치' },
            ]}
          />
          <TweakToggle
            label="주석 표시"
            checked={t.annotations}
            onChange={v => setTweak('annotations', v)}
          />
          <TweakColor
            label="강조색"
            value={t.accent}
            onChange={v => setTweak('accent', v)}
            options={['#c2410c','#0f766e','#1d4ed8','#7c3aed','#1f1f1f']}
          />
        </TweakSection>
        <div style={{ fontSize: 11, color: '#666', lineHeight: 1.4, marginTop: 8 }}>
          ※ 와이어프레임은 IA·네비게이션·밀도 차이를 비교하는 용도입니다. 색·타이포는 다음 단계에서 결정합니다.
        </div>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
