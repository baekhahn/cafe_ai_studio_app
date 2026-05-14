// Screen 1: 프로젝트 대시보드 — list of user's AI-built sites
// 4 variations: sidebar+grid / top nav+list / command-first / dense table

function S1_SidebarGrid({ showAnno }) {
  return (
    <Artboard label="V1" sub="좌측 사이드바 + 카드 그리드">
      <div style={{ display: 'flex', height: '100%' }}>
        <SideBar w={120}>
          <FakeHeading width="70%" size={10} />
          <div style={{ height: 8 }} />
          {['모든 사이트','블로그','쇼핑몰','비즈니스','휴지통'].map((t,i)=>(
            <div key={i} style={{
              fontFamily: 'var(--ui)', fontSize: 11,
              padding: '4px 6px', borderRadius: 4,
              background: i===0?'var(--ink-soft)':'transparent',
              fontWeight: i===0?600:400,
            }}>{t}</div>
          ))}
          <div style={{ flex: 1 }} />
          <WBtn primary w="100%"><WIcon shape="plus" size={10} style={{filter:'invert(1)'}}/> 새 사이트</WBtn>
        </SideBar>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <TopBar>
            <FakeHeading width="120px" size={11} />
            <div style={{ flex: 1 }} />
            <WBox w={140} h={22} style={{ padding: '3px 8px', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>검색…</WBox>
            <WIcon shape="circle" />
          </TopBar>
          <div style={{ padding: 12, flex: 1, overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <WChip active>전체</WChip><WChip>최근</WChip><WChip>공개</WChip>
              </div>
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>정렬 ▾</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {[
                ['우리집 베이커리','쇼핑몰'],
                ['김작가 포트폴리오','비즈니스'],
                ['주말 산행 기록','블로그'],
                ['핸드메이드 향초','쇼핑몰'],
                ['디자인 스튜디오 K','비즈니스'],
                ['독서 노트','블로그'],
              ].map(([title, cat], i) => (
                <WBox key={i} style={{ padding: 0 }}>
                  <WImage h={72} label={cat} style={{ borderRadius: '3px 3px 0 0', borderWidth: 0, borderBottom: '1px solid var(--hairline)' }} />
                  <div style={{ padding: 8 }}>
                    <div style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>{title}</div>
                    <div style={{ fontFamily: 'var(--ui)', fontSize: 9, color: 'var(--ink-muted)', marginTop: 2 }}>{cat} · 2일 전</div>
                  </div>
                </WBox>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Anno x={130} y={30} show={showAnno}>카테고리 + 빠른 액션</Anno>
      <Anno x={300} y={195} show={showAnno}>썸네일 = 실제 사이트 미리보기</Anno>
    </Artboard>
  );
}

function S1_TopNavList({ showAnno }) {
  return (
    <Artboard label="V2" sub="상단 네비 + 리스트 + 미리보기">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <TopBar>
          <FakeHeading width="80px" size={11} />
          <div style={{ display: 'flex', gap: 14, marginLeft: 18, fontFamily: 'var(--ui)', fontSize: 11 }}>
            <span style={{ fontWeight: 600, borderBottom: '1px solid var(--hairline)', paddingBottom: 2 }}>내 사이트</span>
            <span style={{ color: 'var(--ink-muted)' }}>템플릿</span>
            <span style={{ color: 'var(--ink-muted)' }}>도움말</span>
          </div>
          <div style={{ flex: 1 }} />
          <WBox w={160} h={22} style={{ padding: '3px 8px', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>⌘K 검색…</WBox>
          <WBtn primary><WIcon shape="plus" size={10} style={{filter:'invert(1)'}}/> 새 사이트</WBtn>
          <WIcon shape="circle" />
        </TopBar>
        <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <WChip active>모두 12</WChip><WChip>블로그 5</WChip><WChip>쇼핑몰 4</WChip><WChip>비즈니스 3</WChip>
          </div>
          {[
            ['우리집 베이커리','rosebakery.tistory.com','쇼핑몰','오늘'],
            ['김작가 포트폴리오','kimwriter.tistory.com','비즈니스','어제'],
            ['주말 산행 기록','weekendhike.tistory.com','블로그','3일 전'],
            ['핸드메이드 향초','candleworks.tistory.com','쇼핑몰','1주 전'],
          ].map(([title, url, cat, date], i) => (
            <WBox key={i} style={{ padding: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
              <WImage w={80} h={52} label="" style={{ borderWidth: 0, borderRight: '1px solid var(--hairline)', borderRadius: '3px 0 0 3px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>{title}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>{url}</div>
              </div>
              <WChip>{cat}</WChip>
              <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', width: 50 }}>{date}</span>
              <span style={{ paddingRight: 10, fontFamily: 'var(--ui)', fontSize: 14 }}>⋯</span>
            </WBox>
          ))}
        </div>
      </div>
      <Anno x={210} y={42} show={showAnno}>⌘K = 어디서나 호출</Anno>
      <Anno x={20} y={210} show={showAnno}>실제 URL 노출 — .tistory.com 즉시 공개</Anno>
    </Artboard>
  );
}

function S1_CommandFirst({ showAnno }) {
  return (
    <Artboard label="V3" sub="커맨드 우선 · 최소 네비">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar>
          <FakeHeading width="80px" size={11} />
          <div style={{ flex: 1 }} />
          <WIcon shape="circle" />
        </TopBar>
        <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 14 }}>
          <div style={{ fontFamily: 'var(--ui)', fontSize: 18, fontWeight: 600, marginTop: 8 }}>안녕하세요, 지수님</div>
          <div style={{ fontFamily: 'var(--ui)', fontSize: 11, color: 'var(--ink-muted)' }}>무엇을 만들거나 고칠까요?</div>

          <WBox w="92%" h={48} style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 8, borderWidth: 2 }}>
            <WIcon shape="plus" />
            <span style={{ fontFamily: 'var(--ui)', fontSize: 12, color: 'var(--ink-muted)' }}>예: "베이커리 쇼핑몰 만들어줘" 또는 사이트 이름 검색…</span>
          </WBox>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', width: '92%' }}>
            <WChip>＋ 블로그</WChip><WChip>＋ 쇼핑몰</WChip><WChip>＋ 포트폴리오</WChip><WChip>템플릿 둘러보기</WChip>
          </div>

          <div style={{ width: '92%', marginTop: 8 }}>
            <div style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>최근 작업</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                ['우리집 베이커리','쇼핑몰 · 오늘 14:22'],
                ['김작가 포트폴리오','비즈니스 · 어제'],
                ['주말 산행 기록','블로그 · 3일 전'],
              ].map(([t, m], i)=>(
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderBottom: '1px dashed var(--ink-soft)' }}>
                  <WIcon shape="square" size={12} />
                  <span style={{ fontFamily: 'var(--ui)', fontSize: 11, fontWeight: 600 }}>{t}</span>
                  <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>{m}</span>
                  <div style={{ flex: 1 }} />
                  <WIcon shape="arrow" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Anno x={20} y={120} show={showAnno}>대시보드 = 거대한 채팅 입력</Anno>
      <Anno x={300} y={260} show={showAnno}>채팅과 IA 동일 패턴</Anno>
    </Artboard>
  );
}

function S1_DenseTable({ showAnno }) {
  return (
    <Artboard label="V4" sub="고밀도 테이블 · 파워유저">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TopBar dense>
          <FakeHeading width="60px" size={10} />
          <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>/ 사이트</span>
          <div style={{ flex: 1 }} />
          <WBox w={120} h={20} style={{ padding: '2px 6px', fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>⌘K</WBox>
          <WBtn primary sm>＋ 새 사이트</WBtn>
        </TopBar>
        <div style={{ padding: 10, flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <WChip active>전체 12</WChip>
            <WChip>공개 9</WChip>
            <WChip>임시 3</WChip>
            <div style={{ flex: 1 }} />
            <span style={{ fontFamily: 'var(--ui)', fontSize: 10, color: 'var(--ink-muted)' }}>필터 · 정렬 · 보기</span>
          </div>
          <WBox style={{ padding: 0, flex: 1, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '20px 1.4fr 1fr 70px 80px 60px 20px', gap: 8, padding: '6px 10px', borderBottom: '1px solid var(--hairline)', fontFamily: 'var(--ui)', fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4, background: 'var(--surface-strong)' }}>
              <span>□</span><span>이름</span><span>URL</span><span>유형</span><span>상태</span><span>수정</span><span></span>
            </div>
            {[
              ['우리집 베이커리','rosebakery','쇼핑몰','공개','오늘'],
              ['김작가 포트폴리오','kimwriter','비즈니스','공개','어제'],
              ['주말 산행 기록','weekendhike','블로그','공개','3일'],
              ['핸드메이드 향초','candleworks','쇼핑몰','공개','1주'],
              ['디자인 스튜디오 K','dstudio','비즈니스','공개','1주'],
              ['독서 노트','readnotes','블로그','임시','2주'],
              ['빈티지 가구','vintage','쇼핑몰','공개','3주'],
              ['요가 클래스','yoga','비즈니스','임시','한달'],
            ].map(([n,u,t,s,d], i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '20px 1.4fr 1fr 70px 80px 60px 20px', gap: 8, padding: '5px 10px', borderBottom: '1px solid var(--ink-soft)', fontFamily: 'var(--ui)', fontSize: 10, alignItems: 'center' }}>
                <span style={{ color: 'var(--ink-muted)' }}>□</span>
                <span style={{ fontWeight: 600 }}>{n}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--ink-muted)' }}>{u}.tistory.com</span>
                <span>{t}</span>
                <span style={{ color: s==='임시'?'var(--ink-muted)':'inherit' }}>● {s}</span>
                <span style={{ color: 'var(--ink-muted)' }}>{d}</span>
                <span style={{ color: 'var(--ink-muted)' }}>⋯</span>
              </div>
            ))}
          </WBox>
        </div>
      </div>
      <Anno x={50} y={220} show={showAnno}>다중 선택 · 일괄 작업</Anno>
    </Artboard>
  );
}

window.S1 = { S1_SidebarGrid, S1_TopNavList, S1_CommandFirst, S1_DenseTable };
