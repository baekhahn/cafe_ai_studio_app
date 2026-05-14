// Screen 5: 에셋 / 파일 라이브러리 — images, logos uploaded by user

function S5_FullPage({ showAnno }) {
  return (
    <Artboard label="V1" sub="풀페이지 · 그리드 + 사이드">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10 }}>← 캔버스</span>
          <FakeHeading width="80px" size={10} style={{ marginLeft: 8 }} />
          <span style={{ fontFamily: 'var(--ui)', fontSize: 11, color: 'var(--ink-muted)' }}>· 에셋 라이브러리</span>
          <div style={{ flex: 1 }} />
          <WBox w={140} h={22} style={{ padding: '3px 8px', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>이름·태그 검색</WBox>
          <WBtn primary sm>＋ 업로드</WBtn>
        </TopBar>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <SideBar w={120}>
            {[
              ['전체', '124', true],
              ['이미지', '102', false],
              ['로고', '4', false],
              ['아이콘', '12', false],
              ['파일', '6', false],
            ].map(([n, c, a], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 6px', borderRadius: 4, background: a?'var(--ink-soft)':'transparent', fontWeight: a?600:400 }}>
                <span style={{ fontFamily: 'var(--ui)', fontSize: 11, flex: 1 }}>{n}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>{c}</span>
              </div>
            ))}
            <div style={{ padding: '6px 6px 2px', fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>태그</div>
            {['상품','로고','히어로','인스타'].map((t,i)=>(
              <div key={i} style={{ padding: '3px 6px', fontFamily: 'var(--ui)', fontSize: 10 }}># {t}</div>
            ))}
            <div style={{ flex: 1 }} />
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>2.4 / 5 GB</div>
            <div style={{ height: 4, background: 'var(--surface-strong)', border: '1px solid var(--ink)', borderRadius: 2 }}>
              <div style={{ width: '48%', height: '100%', background: 'var(--ink)' }} />
            </div>
          </SideBar>
          <div style={{ flex: 1, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <WChip active>최근</WChip><WChip>이름</WChip><WChip>크기</WChip>
              <div style={{ flex: 1 }} />
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>▦ ▤</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, flex: 1, overflow: 'hidden', alignContent: 'start' }}>
              {Array.from({length: 12}).map((_, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 3, border: i===2?'2px solid var(--accent)':'none', padding: i===2?2:0, borderRadius: 4 }}>
                  <WImage h={62} label={`img_${(i+1).toString().padStart(2,'0')}`} />
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--ink-muted)' }}>{(i+1).toString().padStart(2,'0')}.jpg · {(120+i*20)}kb</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Anno x={150} y={195} show={showAnno}>드래그 = 캔버스에 즉시 사용</Anno>
      <Anno x={10} y={295} show={showAnno}>저장 용량 표시</Anno>
    </Artboard>
  );
}

function S5_Drawer({ showAnno }) {
  return (
    <Artboard label="V2" sub="우측 드로어 · 캔버스 옆">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WChip>에셋</WChip>
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <div style={{ flex: 1, background: 'var(--surface-strong)', padding: 12, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
            <WBox style={{ background: 'var(--canvas)', width: '100%', height: '100%', padding: 0 }}>
              <div style={{ position: 'relative' }}>
                <WImage h={70} label="hero" style={{ borderWidth: 0, borderRadius: 0, borderBottom: '1px solid var(--hairline)' }} />
                <div style={{ position: 'absolute', inset: -3, border: '2px dashed var(--accent)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontFamily: 'var(--hand)', fontSize: 14, color: 'var(--accent)' }}>↓ 드롭</div>
              </div>
              <div style={{ padding: 10 }}>
                <FakeHeading width="40%" size={10} />
                <div style={{ height: 6 }} />
                <FakeText lines={2} />
              </div>
            </WBox>
          </div>
          <div style={{ width: 175, borderLeft: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: 8, borderBottom: '1px solid var(--ink-soft)' }}>
              <WBox h={22} style={{ padding: '3px 6px', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>검색…</WBox>
            </div>
            <div style={{ padding: '6px 8px', display: 'flex', gap: 4 }}>
              <WChip active>전체</WChip><WChip>최근</WChip><WChip>로고</WChip>
            </div>
            <div style={{ flex: 1, padding: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, alignContent: 'start', overflow: 'hidden' }}>
              {Array.from({length: 10}).map((_, i) => (
                <WImage key={i} h={52} label="" />
              ))}
            </div>
            <div style={{ padding: 8, borderTop: '1px solid var(--ink-soft)' }}>
              <WBtn sm w="100%">＋ 업로드</WBtn>
            </div>
          </div>
        </div>
      </div>
      <Anno x={20} y={210} show={showAnno}>이미지를 영역에 드롭</Anno>
    </Artboard>
  );
}

function S5_ModalPicker({ showAnno }) {
  return (
    <Artboard label="V3" sub="모달 피커 · 이미지 교체 흐름">
      <div style={{ height: '100%', background: 'rgba(0,0,0,0.08)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.35, padding: 14 }}>
          <WBox style={{ height: '100%', padding: 0 }}>
            <WImage h={70} label="" style={{ borderWidth: 0, borderRadius: 0 }} />
            <div style={{ padding: 10 }}>
              <FakeHeading width="40%" size={10} />
              <div style={{ height: 6 }} />
              <FakeText lines={3} />
            </div>
          </WBox>
        </div>
        <div style={{ position: 'absolute', top: 20, left: 20, right: 20, bottom: 20, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 8, padding: 14, boxShadow: '6px 6px 0 rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FakeHeading width="35%" size={12} />
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: 'var(--ui)', fontSize: 14, color: 'var(--ink-muted)' }}>×</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <WChip active>내 라이브러리</WChip>
            <WChip>업로드</WChip>
            <WChip>스톡 이미지</WChip>
            <WChip>AI 생성</WChip>
          </div>
          <WBox h={50} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8, borderStyle: 'dashed' }}>
            <WIcon shape="plus" size={18} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>파일을 끌어놓거나 클릭해 업로드</div>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>JPG · PNG · WebP · 최대 10MB</div>
            </div>
            <WBtn sm>찾아보기</WBtn>
          </WBox>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: 6, flex: 1, overflow: 'hidden', alignContent: 'start' }}>
            {Array.from({length: 15}).map((_, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <WImage h={48} label="" style={{ border: i===4?'2px solid var(--accent)':'1px solid var(--hairline)' }} />
                {i===4 && <span style={{ position: 'absolute', top: 2, right: 2, background: 'var(--accent)', color: 'var(--canvas)', fontSize: 8, padding: '1px 4px', borderRadius: 2, fontFamily: 'var(--ui)' }}>✓</span>}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 8, borderTop: '1px solid var(--ink-soft)' }}>
            <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>1개 선택</span>
            <div style={{ flex: 1 }} />
            <WBtn sm>취소</WBtn>
            <WBtn primary sm>삽입</WBtn>
          </div>
        </div>
      </div>
      <Anno x={20} y={130} show={showAnno}>스톡·AI 생성도 같은 흐름</Anno>
    </Artboard>
  );
}

function S5_InlineBrowser({ showAnno }) {
  return (
    <Artboard label="V4" sub="채팅 안 인라인 브라우저">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="100px" size={10} />
          <div style={{ flex: 1 }} />
          <WBtn primary sm>적용</WBtn>
        </TopBar>
        <div style={{ flex: 1, padding: 14, background: 'var(--surface-strong)', display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
          <div style={{ alignSelf: 'flex-end', maxWidth: '70%' }}>
            <WBox style={{ padding: 8, background: 'var(--ink)', color: 'var(--canvas)' }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11 }}>히어로 이미지 바꿔줘</div>
            </WBox>
          </div>
          <div style={{ maxWidth: '92%' }}>
            <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', marginBottom: 3 }}>◇ AI</div>
            <WBox style={{ padding: 10 }}>
              <div style={{ fontFamily: 'var(--ui)', fontSize: 11, marginBottom: 6 }}>라이브러리에서 골라보세요</div>
              <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
                <WChip active>내 이미지</WChip><WChip>스톡</WChip><WChip>AI 생성</WChip>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 5 }}>
                {Array.from({length: 8}).map((_, i) => (
                  <WImage key={i} h={42} label="" style={{ border: i===1?'2px solid var(--accent)':'1px solid var(--hairline)' }}/>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <WBtn sm>＋ 업로드</WBtn>
                <div style={{ flex: 1 }} />
                <span style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)' }}>1개 선택</span>
                <WBtn primary sm>적용</WBtn>
              </div>
            </WBox>
          </div>
          <div style={{ flex: 1 }} />
          <WBox h={36} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', flex: 1 }}>또는 직접 설명…</span>
            <WIcon shape="send" />
          </WBox>
        </div>
      </div>
      <Anno x={20} y={140} show={showAnno}>채팅을 벗어나지 않음</Anno>
    </Artboard>
  );
}

window.S5 = { S5_FullPage, S5_Drawer, S5_ModalPicker, S5_InlineBrowser };
