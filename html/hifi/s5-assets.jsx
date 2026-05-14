// Hi-Fi S5 — 에셋 라이브러리 (V1: 풀페이지 + 사이드바 + 그리드)

function HiFi_S5() {
  const folders = [
    { name: '전체', count: 124, icon: 'grid', active: true },
    { name: '이미지', count: 102, icon: 'image' },
    { name: '로고·아이콘', count: 16, icon: 'star' },
    { name: '파일', count: 6, icon: 'folder' },
    { name: '휴지통', count: 3, icon: 'trash' },
  ];
  const tags = ['상품', '로고', '히어로', '인스타', '시즌', '베스트셀러'];
  const items = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    name: ['hero_winter','baguette_01','crouss_studio','signature_set','flatlay_set','tea_pairing','window_morning','tray_close','baker_hands','flour_dust','signature_box','window_evening','workshop_01','workshop_02','autumn_leaves','warm_morning','seasonal','classic'][i],
    kb: [248, 480, 312, 1200, 560, 224, 840, 388, 920, 156, 432, 728, 540, 360, 296, 612, 184, 940][i],
    tag: ['상품', '히어로', '상품', '베스트셀러', '인스타', '상품', '히어로', '상품', '시즌', '시즌', '베스트셀러', '히어로', '인스타', '인스타', '시즌', '히어로', '시즌', '상품'][i],
    used: i < 8,
  }));
  return (
    <div className="screen">
      {/* TOP NAV */}
      <div className="hf-topnav">
        <div className="hf-topnav__inner">
          <div className="hf-topnav__left">
            <Wordmark size={20} />
            <nav className="hf-topnav__menu">
              <a className="hf-nav-link">내 사이트</a>
              <a className="hf-nav-link hf-nav-link--active">에셋</a>
              <a className="hf-nav-link">템플릿</a>
              <a className="hf-nav-link">도움말</a>
            </nav>
          </div>
          <div className="hf-topnav__right">
            <SearchPill placeholder="이름·태그 검색" kbd width={300} />
            <Button variant="primary" icon={<Icon name="upload" size={18} color="#fff"/>}>업로드</Button>
            <div className="hf-avatar">JS</div>
          </div>
        </div>
      </div>

      <div className="hf-asset-body">
        {/* SIDEBAR */}
        <aside className="hf-asset-side">
          <div className="hf-asset-side__head">
            <div className="hf-eyebrow">LIBRARY</div>
            <h2 className="hf-asset-side__title">에셋</h2>
          </div>

          <nav className="hf-asset-side__nav">
            {folders.map((f, i) => (
              <a key={i} className={'hf-side-item ' + (f.active ? 'hf-side-item--active' : '')}>
                <Icon name={f.icon} size={16} color={f.active ? '#0a0b0d' : '#7c828a'} />
                <span className="hf-side-item__name">{f.name}</span>
                <span className="hf-side-item__count">{f.count}</span>
              </a>
            ))}
          </nav>

          <div className="hf-asset-side__group">
            <div className="hf-asset-side__group-label">
              <span>태그</span>
              <button className="hf-link-btn">관리</button>
            </div>
            <div className="hf-tag-cloud">
              {tags.map((t, i) => (
                <span key={i} className="hf-tag-pill"># {t}</span>
              ))}
            </div>
          </div>

          <div className="hf-asset-side__group">
            <div className="hf-asset-side__group-label">
              <span>사이트별</span>
            </div>
            <div className="hf-site-list">
              {['우리집 베이커리','김작가 포트폴리오','주말 산행 기록'].map((n, i) => (
                <a key={i} className="hf-site-link">
                  <span className="hf-site-link__dot" style={{ background: ['#0052ff','#05b169','#f4b000'][i] }}/>
                  <span className="hf-site-link__name">{n}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hf-asset-side__storage">
            <div className="hf-storage__head">
              <span className="hf-storage__label">저장 공간</span>
              <span className="hf-storage__num">2.4 / 5 GB</span>
            </div>
            <div className="hf-storage__bar">
              <div className="hf-storage__fill" style={{ width: '48%' }} />
            </div>
            <div className="hf-storage__hint">평생 무료 플랜 · 추가 용량은 별도 안내</div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="hf-asset-main">
          <div className="hf-asset-head">
            <div>
              <h1 className="hf-h1">전체 에셋</h1>
              <p className="hf-lede">사이트 어디서든 끌어다 사용할 수 있어요. AI가 자동으로 태그를 붙입니다.</p>
            </div>
            <div className="hf-asset-head__actions">
              <Button variant="outline-light" size="md" icon={<Icon name="folder" size={16}/>}>새 폴더</Button>
              <Button variant="outline-light" size="md" icon={<Icon name="tag" size={16}/>}>대량 태그</Button>
            </div>
          </div>

          <div className="hf-asset-toolbar">
            <div className="hf-asset-toolbar__chips">
              <Chip active tone="soft">최근</Chip>
              <Chip tone="soft">이름</Chip>
              <Chip tone="soft">크기</Chip>
              <Chip tone="soft">자주 쓴</Chip>
              <Chip tone="soft">미사용</Chip>
            </div>
            <div className="hf-asset-toolbar__right">
              <span className="hf-asset-toolbar__count">124개 항목 · 2개 선택됨</span>
              <div className="hf-view-toggle">
                <button className="hf-view-toggle__btn hf-view-toggle__btn--active"><Icon name="grid" size={16}/></button>
                <button className="hf-view-toggle__btn"><Icon name="list" size={16}/></button>
              </div>
            </div>
          </div>

          {/* Drop zone hint */}
          <div className="hf-drop-zone">
            <div className="hf-drop-zone__icon">
              <Icon name="upload" size={20} color="#0052ff"/>
            </div>
            <div>
              <div className="hf-drop-zone__title">파일을 끌어 놓거나 클릭해 업로드</div>
              <div className="hf-drop-zone__sub">JPG · PNG · WebP · SVG · MP4 — 최대 50MB · 자동 최적화</div>
            </div>
            <Button variant="secondary-light" size="sm">파일 선택</Button>
          </div>

          {/* Grid */}
          <div className="hf-asset-grid">
            {items.map((it, i) => (
              <article key={i} className={'hf-asset-card ' + (i === 2 ? 'hf-asset-card--selected' : '') + (i === 5 ? ' hf-asset-card--selected' : '')}>
                <div className="hf-asset-card__thumb">
                  <ImageSlot h={170} label={it.name.replace('_', ' ')} style={{ borderRadius: 0 }} />
                  {(i === 2 || i === 5) && (
                    <span className="hf-asset-card__check">
                      <Icon name="check" size={14} color="#fff"/>
                    </span>
                  )}
                  {it.used && (
                    <span className="hf-asset-card__badge">
                      <span className="hf-dot-status" style={{background:'var(--semantic-up)'}}/>
                      사용 중
                    </span>
                  )}
                </div>
                <div className="hf-asset-card__body">
                  <div className="hf-asset-card__row">
                    <div className="hf-asset-card__name">{it.name}.jpg</div>
                    <button className="hf-icon-btn hf-icon-btn--sm"><Icon name="more" size={16} color="#7c828a"/></button>
                  </div>
                  <div className="hf-asset-card__meta">
                    <span className="hf-asset-card__tag"># {it.tag}</span>
                    <span className="hf-asset-card__dot">·</span>
                    <span className="hf-asset-card__size">{it.kb} KB</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>

      {/* Selection bar — appears when items selected */}
      <div className="hf-select-bar">
        <div className="hf-select-bar__inner">
          <span className="hf-select-bar__count">2개 선택됨</span>
          <div className="hf-select-bar__divider"/>
          <button className="hf-select-bar__action"><Icon name="tag" size={16}/> 태그</button>
          <button className="hf-select-bar__action"><Icon name="folder" size={16}/> 이동</button>
          <button className="hf-select-bar__action"><Icon name="upload" size={16}/> 내려받기</button>
          <button className="hf-select-bar__action hf-select-bar__action--danger"><Icon name="trash" size={16}/> 삭제</button>
          <div style={{flex:1}}/>
          <button className="hf-select-bar__close"><Icon name="close" size={16} color="#a8acb3"/></button>
        </div>
      </div>
    </div>
  );
}

window.HiFi_S5 = HiFi_S5;
