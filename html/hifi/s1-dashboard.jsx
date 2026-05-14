// Hi-Fi S1 — 프로젝트 대시보드 (V2: 상단 네비 + 리스트)

function HiFi_S1() {
  return (
    <div className="screen">
      {/* TOP NAV */}
      <div className="hf-topnav">
        <div className="hf-topnav__inner">
          <div className="hf-topnav__left">
            <Wordmark size={20} />
            <nav className="hf-topnav__menu">
              <a className="hf-nav-link hf-nav-link--active">내 사이트</a>
              <a className="hf-nav-link">템플릿</a>
              <a className="hf-nav-link">도움말</a>
              <a className="hf-nav-link">변경 로그</a>
            </nav>
          </div>
          <div className="hf-topnav__right">
            <SearchPill placeholder="사이트·페이지 검색" kbd width={280} />
            <Button variant="primary" icon={<Icon name="plus" size={18} color="#fff" />}>새 사이트</Button>
            <div className="hf-avatar">JS</div>
          </div>
        </div>
      </div>

      {/* PAGE HEADER */}
      <div className="hf-page">
        <div className="hf-page__head">
          <div>
            <div className="hf-eyebrow">DASHBOARD</div>
            <h1 className="hf-h1">내 사이트</h1>
            <p className="hf-lede">자연어 채팅만으로 만들고, 매일 고치고, 평생 운영하세요.</p>
          </div>
          <div className="hf-page__stats">
            <div className="hf-stat">
              <div className="hf-stat__num">12</div>
              <div className="hf-stat__label">전체 사이트</div>
            </div>
            <div className="hf-stat">
              <div className="hf-stat__num">9</div>
              <div className="hf-stat__label">공개</div>
            </div>
            <div className="hf-stat">
              <div className="hf-stat__num"><span style={{color:'var(--semantic-up)'}}>+24%</span></div>
              <div className="hf-stat__label">이번 주 방문</div>
            </div>
          </div>
        </div>

        {/* Filter row */}
        <div className="hf-filter">
          <div className="hf-filter__chips">
            <Chip active tone="soft">모두 <span style={{opacity:0.6, marginLeft:4}}>12</span></Chip>
            <Chip tone="soft">블로그 <span style={{opacity:0.5, marginLeft:4}}>5</span></Chip>
            <Chip tone="soft">쇼핑몰 <span style={{opacity:0.5, marginLeft:4}}>4</span></Chip>
            <Chip tone="soft">비즈니스 <span style={{opacity:0.5, marginLeft:4}}>3</span></Chip>
          </div>
          <div className="hf-filter__sort">
            <Chip tone="outline" size="sm">
              최근 수정 <Icon name="chevronDown" size={14} color="#7c828a"/>
            </Chip>
          </div>
        </div>

        {/* Site list */}
        <div className="hf-list">
          {SITES.map((s, i) => (
            <article key={i} className="hf-row">
              <ImageSlot w={120} h={76} label={s.kind} style={{ borderRadius: 14 }} />
              <div className="hf-row__main">
                <div className="hf-row__title">
                  {s.name}
                  {s.featured && <BadgePill tone="blue">신규</BadgePill>}
                </div>
                <div className="hf-row__url">{s.url}</div>
                <div className="hf-row__meta">
                  <span className="hf-row__kind">{s.kind}</span>
                  <span className="hf-row__dot">·</span>
                  <span>{s.pages}페이지</span>
                  <span className="hf-row__dot">·</span>
                  <span>최근 수정 {s.modified}</span>
                </div>
              </div>
              <div className="hf-row__metrics">
                <div className="hf-metric">
                  <div className="hf-metric__num">{s.visits}</div>
                  <div className="hf-metric__label">7일 방문</div>
                </div>
                <div className="hf-metric">
                  <div className="hf-metric__num" style={{ color: s.delta.startsWith('-') ? 'var(--semantic-down)' : 'var(--semantic-up)' }}>{s.delta}</div>
                  <div className="hf-metric__label">증감</div>
                </div>
              </div>
              <div className="hf-row__status">
                <span className="hf-dot-status" style={{ background: s.status === '공개' ? 'var(--semantic-up)' : 'var(--muted-soft)' }} />
                <span className="hf-status-label">{s.status}</span>
              </div>
              <Button variant="secondary-light" size="sm">열기</Button>
              <button className="hf-icon-btn" aria-label="more"><Icon name="more" size={20} color="#7c828a"/></button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const SITES = [
  { name: '우리집 베이커리', url: 'rosebakery.tistory.com', kind: '쇼핑몰', pages: 14, modified: '오늘 14:22', visits: '1,284', delta: '+18%', status: '공개', featured: true },
  { name: '김작가 포트폴리오', url: 'kimwriter.tistory.com', kind: '비즈니스', pages: 9, modified: '어제', visits: '642', delta: '+7%', status: '공개' },
  { name: '주말 산행 기록', url: 'weekendhike.tistory.com', kind: '블로그', pages: 47, modified: '3일 전', visits: '2,108', delta: '+24%', status: '공개' },
  { name: '핸드메이드 향초', url: 'candleworks.tistory.com', kind: '쇼핑몰', pages: 22, modified: '1주 전', visits: '894', delta: '-3%', status: '공개' },
  { name: '디자인 스튜디오 K', url: 'dstudio.tistory.com', kind: '비즈니스', pages: 7, modified: '2주 전', visits: '312', delta: '+2%', status: '임시' },
  { name: '독서 노트', url: 'readnotes.tistory.com', kind: '블로그', pages: 31, modified: '3주 전', visits: '78', delta: '-12%', status: '임시' },
];

window.HiFi_S1 = HiFi_S1;
