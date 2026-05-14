// Screen 3: AI 채팅 인터페이스 — focused chat patterns
// Different chat-driven editing UX: turn-by-turn quiz / inline contextual / palette / journal

function S3_QuizChat({ showAnno }) {
  return (
    <Artboard label="V1" sub="객관식 질문 카드 (PRD 핵심)">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>새 사이트 만들기</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>3 / 5 단계</span>
        </TopBar>
        <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden', background: 'var(--surface-strong)' }}>
          {/* user msg */}
          <div style={{ alignSelf: 'flex-end', maxWidth: '78%' }}>
            <WBox style={{ padding: 10, background: 'var(--ink)', color: 'var(--canvas)' }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11 }}>포트폴리오 느낌, 사진 크게 보여주고 싶어</div>
            </WBox>
          </div>
          {/* ai response */}
          <div style={{ maxWidth: '85%' }}>
            <div style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', marginBottom: 4 }}>◇ AI</div>
            <WBox style={{ padding: 10 }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11, marginBottom: 8 }}>몇 가지 결정만 해주시면 시안을 만들게요.</div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600, marginBottom: 4 }}>색감</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, marginBottom: 8 }}>
                <WBox style={{ padding: 6, textAlign: 'center', background: 'var(--surface-strong)' }}>
                  <div style={{ height: 14, background: '#f0e8da', border: '1px solid var(--ink)', marginBottom: 3 }} />
                  <div style={{ fontFamily: 'var(--ui)', fontSize: 9 }}>웜 뉴트럴</div>
                </WBox>
                <WBox style={{ padding: 6, textAlign: 'center' }}>
                  <div style={{ height: 14, background: '#e6ecef', border: '1px solid var(--ink)', marginBottom: 3 }} />
                  <div style={{ fontFamily: 'var(--ui)', fontSize: 9 }}>쿨 뉴트럴</div>
                </WBox>
                <WBox style={{ padding: 6, textAlign: 'center' }}>
                  <div style={{ height: 14, background: '#1a1a1a', border: '1px solid var(--ink)', marginBottom: 3 }} />
                  <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink)' }}>딥 모노</div>
                </WBox>
              </div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600, marginBottom: 4 }}>본문 폭</div>
              <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
                <WChip active>좁게</WChip><WChip>보통</WChip><WChip>풀폭</WChip>
              </div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600, marginBottom: 4 }}>카드 밀도</div>
              <div style={{ display: 'flex', gap: 4 }}>
                <WChip>적게</WChip><WChip active>보통</WChip><WChip>많이</WChip>
              </div>
            </WBox>
          </div>
          <div style={{ flex: 1 }} />
          <WBox h={36} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>또는 자유롭게 입력…</span>
            <WBtn primary sm>이대로 만들기 →</WBtn>
          </WBox>
        </div>
      </div>
      <Anno x={220} y={140} show={showAnno}>색감 = 시각 스와치</Anno>
      <Anno x={20} y={420} show={showAnno}>자유 입력도 가능 — 선택지 강제 X</Anno>
    </Artboard>
  );
}

function S3_InlineContext({ showAnno }) {
  return (
    <Artboard label="V2" sub="콕 집어 인라인 편집">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>편집 중</span>
          <div style={{ flex: 1 }} />
          <WBtn sm>되돌리기</WBtn>
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, padding: 14, background: 'var(--surface-strong)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', overflow: 'hidden', position: 'relative' }}>
          <WBox style={{ background: 'var(--canvas)', width: '90%', height: '95%', padding: 0, position: 'relative' }}>
            {/* hero — selected */}
            <div style={{ position: 'relative' }}>
              <WImage h={80} label="hero" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
              <div style={{ position: 'absolute', inset: -3, border: '2px solid var(--accent)', borderRadius: 4, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: -22, left: -3, background: 'var(--accent)', color: 'var(--canvas)', padding: '2px 6px', fontFamily: 'var(--ui)', fontSize: 9, borderRadius: 3 }}>히어로 영역</div>
            </div>
            <div style={{ padding: 10 }}>
              <FakeHeading width="50%" size={11} />
              <div style={{ height: 6 }} />
              <FakeText lines={2} />
              <div style={{ height: 10 }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                <WImage h={42} label="" /><WImage h={42} label="" /><WImage h={42} label="" />
              </div>
            </div>

            {/* inline mini-chat anchored to selected */}
            <div style={{ position: 'absolute', right: 8, top: 86, width: 170, background: 'var(--canvas)', border: '1.5px solid var(--accent)', borderRadius: 6, padding: 8, boxShadow: '3px 3px 0 rgba(0,0,0,0.04)' }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--accent)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.4 }}>히어로 편집</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 6 }}>
                <WChip>큰 이미지로</WChip>
                <WChip>영상 배경</WChip>
                <WChip>좌우 분할</WChip>
                <WChip>제거</WChip>
              </div>
              <WBox h={28} style={{ padding: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', flex: 1 }}>자유 입력…</span>
                <WIcon shape="send" size={10} />
              </WBox>
            </div>
          </WBox>
        </div>
      </div>
      <Anno x={20} y={200} show={showAnno}>요소 클릭 → 그 자리에서 채팅</Anno>
    </Artboard>
  );
}

function S3_Palette({ showAnno }) {
  return (
    <Artboard label="V3" sub="커맨드 팔레트 (⌘K)">
      <div style={{ height: '100%', background: 'rgba(0,0,0,0.08)', position: 'relative' }}>
        {/* backdrop hint of canvas */}
        <div style={{ position: 'absolute', inset: 14, opacity: 0.5 }}>
          <WBox style={{ background: 'var(--canvas)', width: '100%', height: '100%', padding: 0 }}>
            <WImage h={60} label="" style={{ borderWidth: 0, borderRadius: 0, borderBottom: '1px solid var(--hairline)' }} />
            <div style={{ padding: 10 }}>
              <FakeHeading width="40%" size={10} />
              <div style={{ height: 6 }} />
              <FakeText lines={3} />
            </div>
          </WBox>
        </div>
        {/* palette */}
        <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)', width: 360, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 8, boxShadow: '6px 6px 0 rgba(0,0,0,0.08)', overflow: 'hidden' }}>
          <div style={{ padding: 12, borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-muted)' }}>⌘K</span>
            <span style={{ fontFamily: 'var(--ui)', fontSize: 13 }}>색 더 차분하게_</span>
            <div style={{ flex: 1 }} />
            <WChip>에이전트 ▾</WChip>
          </div>
          <div style={{ padding: '6px 0' }}>
            <div style={{ padding: '4px 12px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>제안</div>
            {['색 톤다운 (-1 채도)','색 톤다운 (-2 채도)','완전 모노톤으로','액센트만 차분하게'].map((t,i)=>(
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: i===0?'var(--ink-soft)':'transparent' }}>
                <WIcon shape="diamond" size={10} />
                <span style={{ fontFamily: 'var(--ui)', fontSize: 11, flex: 1 }}>{t}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>{i===0?'↵':''}</span>
              </div>
            ))}
            <div style={{ padding: '4px 12px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 4 }}>최근</div>
            {['사이드바 없애줘','가을 분위기로','히어로를 큰 이미지로'].map((t,i)=>(
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px' }}>
                <WIcon shape="square" size={10} />
                <span style={{ fontFamily: 'var(--ui)', fontSize: 11, flex: 1 }}>{t}</span>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>1시간 전</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '6px 12px', borderTop: '1px solid var(--hairline)', background: 'var(--surface-strong)', display: 'flex', gap: 12, fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>
            <span>↑↓ 이동</span><span>↵ 실행</span><span>esc 닫기</span>
          </div>
        </div>
      </div>
      <Anno x={20} y={50} show={showAnno}>⌘K — 키보드 우선</Anno>
      <Anno x={20} y={260} show={showAnno}>입력하면 AI 즉시 옵션 제안</Anno>
    </Artboard>
  );
}

function S3_Journal({ showAnno }) {
  return (
    <Artboard label="V4" sub="대화 + 변경 이력 (journal)">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WChip active>채팅</WChip><WChip>변경 이력</WChip>
        </TopBar>
        <div style={{ flex: 1, padding: 14, overflow: 'hidden' }}>
          <div style={{ position: 'relative', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ position: 'absolute', left: 6, top: 4, bottom: 4, width: 1.5, background: 'var(--ink)' }} />
            {[
              ['오늘 14:22','너','색 차분하게',null],
              ['오늘 14:22','AI','팔레트 3곳 변경','before/after'],
              ['오늘 14:25','너','사이드바 없애줘',null],
              ['오늘 14:25','AI','사이드바 제거 · 본문폭 +12%','preview'],
              ['오늘 14:30','너','히어로 가을 분위기로',null],
              ['오늘 14:30','AI','완료 — 3가지 시안','3 options'],
            ].map(([when, who, msg, extra], i) => (
              <div key={i} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: -16, top: 4, width: 8, height: 8, background: who==='너'?'var(--ink)':'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: '50%' }} />
                <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>{when} · {who}</div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: who==='너'?600:400, marginTop: 1 }}>{msg}</div>
                {extra && (
                  <WBox style={{ padding: 6, marginTop: 4, display: 'flex', gap: 4 }}>
                    {extra==='before/after' && <>
                      <WImage h={32} label="before" style={{ flex: 1 }} />
                      <WIcon shape="arrow" size={12} style={{ alignSelf: 'center' }} />
                      <WImage h={32} label="after" style={{ flex: 1 }} />
                    </>}
                    {extra==='preview' && <WImage h={32} label="preview" />}
                    {extra==='3 options' && <>
                      <WImage h={32} label="A" style={{ flex: 1 }} />
                      <WImage h={32} label="B" style={{ flex: 1 }} />
                      <WImage h={32} label="C" style={{ flex: 1 }} />
                    </>}
                  </WBox>
                )}
                {who==='AI' && (
                  <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                    <WChip>되돌리기</WChip>
                    <WChip>다시 시도</WChip>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: 10, borderTop: '1px solid var(--hairline)' }}>
          <WBox h={36} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>이어서 고치기…</span>
            <WIcon shape="send" />
          </WBox>
        </div>
      </div>
      <Anno x={250} y={130} show={showAnno}>모든 변경에 되돌리기 한 번에</Anno>
    </Artboard>
  );
}

window.S3 = { S3_QuizChat, S3_InlineContext, S3_Palette, S3_Journal };
