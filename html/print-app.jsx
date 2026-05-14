// Print version — renders all 5 screens stacked, each section on its own page

const SCREENS_PRINT = [
  { id: 's1', label: '프로젝트 대시보드', sub: 'Project Dashboard', mod: () => window.S1, keys: ['S1_SidebarGrid','S1_TopNavList','S1_CommandFirst','S1_DenseTable'] },
  { id: 's2', label: '스튜디오 캔버스',   sub: 'Studio Canvas',     mod: () => window.S2, keys: ['S2_SplitChat','S2_ChatDrawer','S2_BottomDock','S2_FloatingChat'] },
  { id: 's3', label: 'AI 채팅 인터페이스', sub: 'AI Chat',           mod: () => window.S3, keys: ['S3_QuizChat','S3_InlineContext','S3_Palette','S3_Journal'] },
  { id: 's4', label: '모델 / 에이전트',    sub: 'Model & Agent',     mod: () => window.S4, keys: ['S4_ModalCards','S4_SidebarList','S4_InlineSwitcher','S4_Persona'] },
  { id: 's5', label: '에셋 라이브러리',    sub: 'Asset Library',     mod: () => window.S5, keys: ['S5_FullPage','S5_Drawer','S5_ModalPicker','S5_InlineBrowser'] },
];

function PrintApp() {
  return (
    <div className="print-doc">
      {/* cover page */}
      <section className="page page--cover">
        <div className="cover">
          <div className="cover__mark">◆</div>
          <h1 className="cover__title">AXZ AI 스튜디오</h1>
          <div className="cover__kicker">와이어프레임 탐색 · Wireframe Exploration</div>
          <div className="cover__divider"></div>
          <div className="cover__sub">티스토리 AI 스튜디오 v2 — 에디터 UI 옵션 (5 × 4 = 20종)</div>
          <ol className="cover__toc">
            {SCREENS_PRINT.map((s, i) => (
              <li key={s.id}>
                <span className="cover__num">{String(i+1).padStart(2,'0')}</span>
                <span className="cover__name">{s.label}</span>
                <span className="cover__en">{s.sub}</span>
              </li>
            ))}
          </ol>
          <div className="cover__legend">
            <span><span className="dot dot--ink"></span>확정 요소</span>
            <span><span className="dot dot--accent"></span>주석/의도</span>
            <span><span className="dot dot--dashed"></span>검토 필요</span>
          </div>
        </div>
      </section>

      {SCREENS_PRINT.map((s, i) => {
        const mod = s.mod();
        return (
          <section key={s.id} className="page page--screen">
            <header className="page__head">
              <div className="page__num">{String(i+1).padStart(2,'0')} / 05</div>
              <div className="page__titles">
                <div className="page__label">{s.label}</div>
                <div className="page__sub">{s.sub} · 4 variations</div>
              </div>
              <div className="page__doc">AXZ AI 스튜디오 · 와이어프레임</div>
            </header>
            <div className="page__row">
              {s.keys.map((k) => {
                const Comp = mod && mod[k];
                return Comp ? <Comp key={k} showAnno={true} /> : null;
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PrintApp />);

// Auto-print after fonts + render settle
(async () => {
  if (window.__noAutoPrint) return;
  try { await document.fonts.ready; } catch(e) {}
  await new Promise(r => setTimeout(r, 800));
  window.print();
})();
