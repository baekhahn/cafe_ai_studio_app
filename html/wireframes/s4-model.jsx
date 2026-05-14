// Screen 4: 모델 / 에이전트 선택 — picking what AI does for you
// Solar 3 is the base model; "agents" = specialized AI personas (e.g. 카피라이터, 사진가, SEO)

function S4_ModalCards({ showAnno }) {
  return (
    <Artboard label="V1" sub="모달 · 카드형 선택">
      <div style={{ height: '100%', background: 'rgba(0,0,0,0.06)', position: 'relative' }}>
        {/* faint canvas */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.3, padding: 14 }}>
          <WBox style={{ height: '100%', padding: 0 }}>
            <WImage h={60} label="" style={{ borderWidth: 0, borderBottom: '1px solid var(--hairline)', borderRadius: 0 }} />
            <div style={{ padding: 10 }}>
              <FakeHeading width="40%" size={10} />
              <div style={{ height: 8 }} />
              <FakeText lines={4} />
            </div>
          </WBox>
        </div>
        {/* modal */}
        <div style={{ position: 'absolute', top: 30, left: 30, right: 30, bottom: 30, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 8, padding: 16, boxShadow: '6px 6px 0 rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FakeHeading width="35%" size={13} />
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: 'var(--ui)', fontSize: 14, color: 'var(--ink-muted)' }}>×</span>
          </div>
          <div style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', marginTop: 4 }}>지금 작업에 도움이 될 어시스턴트를 선택하세요</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <WChip active>전체</WChip><WChip>글쓰기</WChip><WChip>디자인</WChip><WChip>상품</WChip><WChip>SEO</WChip>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12, flex: 1, overflow: 'hidden' }}>
            {[
              ['카피라이터','글쓰기','제목·소개글·CTA를 톤에 맞춰 다듬어요',true],
              ['사진가','디자인','이미지 보정·크롭·대체 이미지 제안',false],
              ['스타일리스트','디자인','색·폰트·레이아웃 미세 조정',false],
              ['상품 매니저','상품','상품 설명·가격·옵션 정리',false],
              ['SEO 도우미','SEO','검색 친화적 제목·메타·키워드',false],
              ['＋ 직접 만들기','커스텀','내 작업에 맞는 에이전트 정의',false],
            ].map(([name, cat, desc, active], i) => (
              <WBox key={i} style={{ padding: 10, background: active?'var(--ink-soft)':'var(--canvas)', borderWidth: active?2:1.5, position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <WIcon shape={i%2?'circle':'diamond'} size={14} />
                  <span style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>{name}</span>
                  {active && <span style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--accent)', marginLeft: 'auto' }}>● 사용 중</span>}
                </div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', marginTop: 2 }}>{cat}</div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink)', marginTop: 6, lineHeight: 1.4 }}>{desc}</div>
              </WBox>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--ink-soft)' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>모델: Solar 3 · 한국어 최적화</span>
            <div style={{ flex: 1 }} />
            <WBtn sm>취소</WBtn>
            <WBtn primary sm>선택</WBtn>
          </div>
        </div>
      </div>
      <Anno x={30} y={56} show={showAnno}>모달 = 의도적 선택 순간</Anno>
      <Anno x={20} y={420} show={showAnno}>모델은 항상 Solar 3 · 노출 최소화</Anno>
    </Artboard>
  );
}

function S4_SidebarList({ showAnno }) {
  return (
    <Artboard label="V2" sub="사이드바 · 에이전트 + 상세">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>← 캔버스</span>
          <FakeHeading width="80px" size={10} style={{ marginLeft: 8 }} />
          <span style={{ fontFamily: 'var(--ui)', fontSize: 11, color: 'var(--ink-muted)' }}>· AI 어시스턴트</span>
        </TopBar>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <SideBar w={160} style={{ padding: 6 }}>
            <div style={{ padding: '4px 6px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>주력</div>
            {[
              ['카피라이터', true],
              ['사진가', false],
              ['스타일리스트', false],
            ].map(([n, a], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 6px', borderRadius: 4, background: a?'var(--ink-soft)':'transparent', fontWeight: a?600:400 }}>
                <WIcon shape={i%2?'circle':'diamond'} size={10} />
                <span style={{ fontFamily: 'var(--ui)', fontSize: 11 }}>{n}</span>
                {a && <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--accent)' }}>●</span>}
              </div>
            ))}
            <div style={{ padding: '4px 6px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 6 }}>그 외</div>
            {['상품 매니저','SEO 도우미','이미지 정리','번역가'].map((n, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 6px' }}>
                <WIcon shape="square" size={10} />
                <span style={{ fontFamily: 'var(--ui)', fontSize: 11 }}>{n}</span>
              </div>
            ))}
            <div style={{ flex: 1 }} />
            <WBtn sm w="100%">＋ 새 에이전트</WBtn>
          </SideBar>
          <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <WIcon shape="diamond" size={20} />
              <div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 14, fontWeight: 600 }}>카피라이터</div>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>글쓰기 전문 · Solar 3</div>
              </div>
              <div style={{ flex: 1 }} />
              <WChip active>● 사용 중</WChip>
            </div>
            <FakeText lines={3} />
            <div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600, marginBottom: 4 }}>잘하는 일</div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                <WChip>제목 다듬기</WChip><WChip>CTA 카피</WChip><WChip>소개글</WChip><WChip>톤 일관성</WChip>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: 600, marginBottom: 4 }}>예시 명령</div>
              <WBox style={{ padding: 6, fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', fontStyle: 'italic' }}>"홈 히어로 카피를 더 따뜻하게"</WBox>
              <div style={{ height: 4 }} />
              <WBox style={{ padding: 6, fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', fontStyle: 'italic' }}>"상품 설명 3줄로 줄여줘"</WBox>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: 6 }}>
              <WBtn sm>편집</WBtn>
              <div style={{ flex: 1 }} />
              <WBtn primary sm>이 에이전트로 채팅 시작</WBtn>
            </div>
          </div>
        </div>
      </div>
      <Anno x={10} y={150} show={showAnno}>주력 = 자주 쓰는 3개</Anno>
    </Artboard>
  );
}

function S4_InlineSwitcher({ showAnno }) {
  return (
    <Artboard label="V3" sub="채팅 입력창 내 인라인 스위처">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, padding: 14, background: 'var(--surface-strong)', display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
          <div style={{ alignSelf: 'flex-end', maxWidth: '70%' }}>
            <WBox style={{ padding: 8, background: 'var(--ink)', color: 'var(--canvas)' }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11 }}>홈 히어로 카피 다듬어줘</div>
            </WBox>
          </div>
          <div style={{ maxWidth: '78%' }}>
            <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', marginBottom: 3 }}>◇ 카피라이터</div>
            <WBox style={{ padding: 8 }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11, marginBottom: 4 }}>3가지 톤을 만들어봤어요</div>
              <FakeText lines={2} />
            </WBox>
          </div>
          <div style={{ flex: 1 }} />

          {/* dropdown popover floating above input */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: '100%', left: 0, marginBottom: 6, width: 200, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 6, padding: 6, boxShadow: '3px 3px 0 rgba(0,0,0,0.06)' }}>
              <div style={{ padding: '4px 6px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>에이전트 전환</div>
              {[
                ['카피라이터','글쓰기', true],
                ['사진가','디자인', false],
                ['스타일리스트','디자인', false],
                ['상품 매니저','상품', false],
              ].map(([n, c, a], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 6px', borderRadius: 3, background: a?'var(--ink-soft)':'transparent' }}>
                  <WIcon shape={i%2?'circle':'diamond'} size={10} />
                  <span style={{ fontFamily: 'var(--ui)', fontSize: 10, fontWeight: a?600:400 }}>{n}</span>
                  <span style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>· {c}</span>
                  {a && <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--accent)' }}>↵</span>}
                </div>
              ))}
              <div style={{ padding: '4px 6px', borderTop: '1px solid var(--ink-soft)', marginTop: 4, fontFamily: 'var(--ui)', fontSize: 9 }}>＋ 직접 만들기</div>
            </div>
            <WBox h={42} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--ui)', fontSize: 9, padding: '2px 6px', border: '1px solid var(--hairline)', borderRadius: 999, background: 'var(--surface-strong)' }}>◇ 카피라이터 ▾</span>
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>메시지 입력…</span>
              <WIcon shape="send" />
            </WBox>
          </div>
        </div>
      </div>
      <Anno x={205} y={285} show={showAnno}>"@" 입력으로도 호출 가능</Anno>
    </Artboard>
  );
}

function S4_Persona({ showAnno }) {
  return (
    <Artboard label="V4" sub="페르소나 카드 — 시작 단계">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="120px" size={10} />
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>건너뛰기</span>
        </TopBar>
        <div style={{ flex: 1, padding: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
          <div style={{ fontFamily: 'var(--ui)', fontSize: 16, fontWeight: 600, marginTop: 4 }}>오늘은 누구와 함께 할까요?</div>
          <div style={{ fontFamily: 'var(--ui)', fontSize: 11, color: 'var(--ink-muted)' }}>여러 명을 켤 수 있어요 — 필요할 때 자동 호출</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '92%' }}>
            {[
              ['카피라이터','글쓰기 손길','켜짐'],
              ['사진가','이미지 다듬기','꺼짐'],
              ['스타일리스트','색·폰트·레이아웃','켜짐'],
              ['상품 매니저','상품 설명·가격','꺼짐'],
              ['SEO 도우미','검색 최적화','꺼짐'],
              ['＋ 직접 만들기','내 작업 맞춤','—'],
            ].map(([n, d, s], i) => (
              <WBox key={i} style={{ padding: 10, position: 'relative', borderWidth: s==='켜짐'?2:1.5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <WIcon shape={i%2?'circle':'diamond'} size={16} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>{n}</div>
                    <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>{d}</div>
                  </div>
                  {s !== '—' && (
                    <div style={{ width: 26, height: 14, border: '1px solid var(--hairline)', borderRadius: 999, background: s==='켜짐'?'var(--ink)':'var(--canvas)', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 1, [s==='켜짐'?'right':'left']: 1, width: 9, height: 9, background: s==='켜짐'?'var(--canvas)':'var(--ink)', borderRadius: '50%' }} />
                    </div>
                  )}
                </div>
              </WBox>
            ))}
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '92%' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>2명 켜짐</span>
            <div style={{ flex: 1 }} />
            <WBtn primary>시작하기 →</WBtn>
          </div>
        </div>
      </div>
      <Anno x={140} y={170} show={showAnno}>토글 = 라이트하게</Anno>
    </Artboard>
  );
}

window.S4 = { S4_ModalCards, S4_SidebarList, S4_InlineSwitcher, S4_Persona };
