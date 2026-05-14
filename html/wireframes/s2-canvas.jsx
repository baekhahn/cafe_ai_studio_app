// Screen 2: 스튜디오 캔버스 — main editor where preview + AI chat live
// Core tension: where does the chat live relative to the canvas?

function S2_SplitChat({ showAnno }) {
  return (
    <Artboard label="V1" sub="좌 채팅 · 우 캔버스 (split)">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>← 대시보드</span>
          <FakeHeading width="120px" size={10} style={{ marginLeft: 8 }} />
          <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>rosebakery.tistory.com</span>
          <div style={{ flex: 1 }} />
          <WChip>데스크탑</WChip><WChip>모바일</WChip>
          <WBtn sm>이력</WBtn>
          <WBtn primary sm>적용 → 공개</WBtn>
        </TopBar>
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          {/* LEFT chat */}
          <div style={{ width: 175, borderRight: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', background: 'var(--canvas)' }}>
            <div style={{ padding: 8, borderBottom: '1px solid var(--ink-soft)', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>AI 어시스턴트</div>
            <div style={{ flex: 1, padding: 8, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
              <WBox style={{ padding: 6, background: 'var(--surface-strong)' }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>색을 더 차분하게 해줘</div>
              </WBox>
              <WBox style={{ padding: 6 }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10, marginBottom: 4 }}>어느 정도로?</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <WChip>살짝 톤다운</WChip>
                  <WChip>중간</WChip>
                  <WChip>완전 모노톤</WChip>
                </div>
              </WBox>
              <WBox style={{ padding: 6, background: 'var(--surface-strong)' }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>중간으로</div>
              </WBox>
              <WBox style={{ padding: 6 }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>적용했어요 ✓</div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', marginTop: 2 }}>팔레트 3곳 변경</div>
              </WBox>
            </div>
            <div style={{ padding: 8, borderTop: '1px solid var(--ink-soft)' }}>
              <WBox h={36} style={{ padding: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>고치고 싶은 것을 적어주세요…</span>
                <WIcon shape="send" size={12} />
              </WBox>
            </div>
          </div>
          {/* RIGHT canvas */}
          <div style={{ flex: 1, background: 'var(--surface-strong)', padding: 14, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflow: 'hidden' }}>
            <WBox style={{ background: 'var(--canvas)', width: '95%', height: '95%', padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: 8, borderBottom: '1px solid var(--ink-soft)', display: 'flex', gap: 6, alignItems: 'center' }}>
                <WIcon shape="circle" size={6} /><WIcon shape="circle" size={6} /><WIcon shape="circle" size={6} />
                <FakeHeading width="40%" size={8} style={{ marginLeft: 8 }} />
              </div>
              <WImage h={70} label="hero" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
              <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <FakeHeading width="55%" size={10} />
                <FakeText lines={2} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
                  <WImage h={36} label="" /><WImage h={36} label="" /><WImage h={36} label="" />
                </div>
              </div>
            </WBox>
          </div>
        </div>
      </div>
      <Anno x={185} y={70} show={showAnno}>객관식 질문 카드</Anno>
      <Anno x={185} y={195} show={showAnno}>"수정 = 평생 AI"</Anno>
    </Artboard>
  );
}

function S2_ChatDrawer({ showAnno }) {
  return (
    <Artboard label="V2" sub="우측 채팅 드로어 · 캔버스 우선">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>←</span>
          <FakeHeading width="100px" size={10} style={{ marginLeft: 4 }} />
          <div style={{ flex: 1 }} />
          <WBtn sm>되돌리기</WBtn>
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          {/* canvas full */}
          <div style={{ flex: 1, background: 'var(--surface-strong)', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <WChip active>홈</WChip><WChip>상품 목록</WChip><WChip>상품 상세</WChip><WChip>＋ 페이지</WChip>
              <div style={{ flex: 1 }} />
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>100% ▾</span>
            </div>
            <WBox style={{ background: 'var(--canvas)', flex: 1, padding: 0, display: 'flex', flexDirection: 'column' }}>
              <WImage h={64} label="hero · 큰 배너" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
              <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <FakeHeading width="35%" size={11} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
                  {[0,1,2,3].map(i=>(
                    <div key={i}>
                      <WImage h={48} label="" />
                      <div style={{ height: 4, marginTop: 4, background: 'var(--ink-muted)', borderRadius: 1, width: '70%' }} />
                      <div style={{ height: 4, marginTop: 3, background: 'var(--ink-muted)', borderRadius: 1, width: '40%' }} />
                    </div>
                  ))}
                </div>
              </div>
            </WBox>
          </div>
          {/* right drawer */}
          <div style={{ width: 150, borderLeft: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: 6, borderBottom: '1px solid var(--ink-soft)', display: 'flex', gap: 4 }}>
              <WChip active>채팅</WChip><WChip>이력</WChip>
            </div>
            <div style={{ flex: 1, padding: 8, display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden' }}>
              <WBox style={{ padding: 6, background: 'var(--surface-strong)' }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>히어로를 더 차분하게</div>
              </WBox>
              <WBox style={{ padding: 6 }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>3가지 시안을 만들었어요</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                  <WBox style={{ flex: 1, padding: 4, height: 28 }}><WImage h={20} label="" style={{ border:'none' }}/></WBox>
                  <WBox style={{ flex: 1, padding: 4, height: 28 }}><WImage h={20} label="" style={{ border:'none' }}/></WBox>
                  <WBox style={{ flex: 1, padding: 4, height: 28 }}><WImage h={20} label="" style={{ border:'none' }}/></WBox>
                </div>
              </WBox>
            </div>
            <div style={{ padding: 6, borderTop: '1px solid var(--ink-soft)' }}>
              <WBox h={32} style={{ padding: 6 }}>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>입력…</span>
              </WBox>
            </div>
          </div>
        </div>
      </div>
      <Anno x={20} y={70} show={showAnno}>탭 = 페이지 전환</Anno>
      <Anno x={285} y={150} show={showAnno}>옵션 3개 시각 비교</Anno>
    </Artboard>
  );
}

function S2_BottomDock({ showAnno }) {
  return (
    <Artboard label="V3" sub="하단 도크 · 풀스크린 캔버스">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>←</span>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WChip>데스크탑</WChip><WChip>모바일</WChip>
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, background: 'var(--surface-strong)', padding: 14, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', position: 'relative', minHeight: 0 }}>
          <WBox style={{ background: 'var(--canvas)', width: '100%', maxWidth: 400, height: '100%', padding: 0 }}>
            <WImage h={70} label="hero" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
            <div style={{ padding: 10 }}>
              <FakeHeading width="50%" size={11} />
              <div style={{ height: 8 }} />
              <FakeText lines={3} />
              <div style={{ height: 10 }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <WImage h={60} label="" />
                <WImage h={60} label="" />
              </div>
            </div>
          </WBox>
        </div>
        {/* dock */}
        <div style={{ borderTop: '1px solid var(--hairline)', background: 'var(--canvas)', padding: '8px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', gap: 6, fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>
            <span>최근:</span>
            <WChip>색 톤다운 ✓</WChip>
            <WChip>사이드바 제거 ✓</WChip>
            <WChip>히어로 큰 이미지 ✓</WChip>
          </div>
          <WBox h={42} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
            <WIcon shape="plus" />
            <span style={{ fontFamily: 'var(--ui)', fontSize: 11, color: 'var(--ink-muted)', flex: 1 }}>고치고 싶은 부분을 자연어로 입력 · 영역을 클릭해 콕 집기도 가능</span>
            <WBtn primary sm>전송 →</WBtn>
          </WBox>
        </div>
      </div>
      <Anno x={20} y={310} show={showAnno}>최근 명령 = 다시 적용 가능</Anno>
      <Anno x={250} y={155} show={showAnno}>캔버스 영역 클릭해 콕 집기</Anno>
    </Artboard>
  );
}

function S2_FloatingChat({ showAnno }) {
  return (
    <Artboard label="V4" sub="떠있는 채팅 · 몰입 캔버스">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>←</span>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, background: 'var(--surface-strong)', padding: 14, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', position: 'relative', minHeight: 0, overflow: 'hidden' }}>
          <WBox style={{ background: 'var(--canvas)', width: '100%', maxWidth: 380, height: '100%', padding: 0 }}>
            <WImage h={70} label="" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
            <div style={{ padding: 12 }}>
              <FakeHeading width="55%" size={12} />
              <div style={{ height: 8 }} />
              <FakeText lines={3} />
              <div style={{ height: 10 }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                <WImage h={42} label="" /><WImage h={42} label="" /><WImage h={42} label="" />
              </div>
            </div>
          </WBox>

          {/* floating chat panel */}
          <div style={{ position: 'absolute', right: 16, bottom: 16, width: 220, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 8, boxShadow: '4px 4px 0 0 rgba(0,0,0,0.06)', overflow: 'hidden' }}>
            <div style={{ padding: '6px 10px', borderBottom: '1px solid var(--ink-soft)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <WIcon shape="diamond" size={10} />
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600 }}>AI 어시스턴트</span>
              <div style={{ flex: 1 }} />
              <span style={{ fontFamily: 'var(--ui)', fontSize: 12, color: 'var(--ink-muted)' }}>—</span>
            </div>
            <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <WBox style={{ padding: 6, background: 'var(--surface-strong)' }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>가을 분위기로</div>
              </WBox>
              <WBox style={{ padding: 6 }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>팔레트 교체 완료 ✓</div>
              </WBox>
              <WBox h={28} style={{ padding: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>이어서…</span>
                <WIcon shape="send" size={10} />
              </WBox>
            </div>
          </div>
        </div>
      </div>
      <Anno x={20} y={245} show={showAnno}>채팅 접기/펴기 가능 — 화면 최대 활용</Anno>
    </Artboard>
  );
}

window.S2 = { S2_SplitChat, S2_ChatDrawer, S2_BottomDock, S2_FloatingChat };
