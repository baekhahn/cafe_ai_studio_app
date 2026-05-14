// Hi-Fi S4 — 모델 / 에이전트 선택 (V1: 모달 + 카드)

function HiFi_S4() {
  const agents = [
    { name: '카피라이터', cat: '글쓰기', icon: 'type', tone: 'blue',
      desc: '제목·소개글·CTA를 톤에 맞춰 다듬어요. 한국어 어감에 강합니다.',
      strengths: ['제목 다듬기','CTA 카피','톤 일관성'],
      active: true },
    { name: '사진가', cat: '디자인', icon: 'image', tone: 'soft',
      desc: '이미지 보정·크롭·대체 이미지 제안까지. 사진 중심 사이트에 추천.',
      strengths: ['크롭 제안','보정','대체 이미지'] },
    { name: '스타일리스트', cat: '디자인', icon: 'palette', tone: 'soft',
      desc: '색·폰트·레이아웃을 미세 조정합니다. "더 차분하게" 같은 명령에 강함.',
      strengths: ['팔레트','타이포','간격'] },
    { name: '상품 매니저', cat: '상품', icon: 'cart', tone: 'soft',
      desc: '상품 설명·가격·옵션을 정리합니다. 쇼핑몰 사이트 운영에 추천.',
      strengths: ['상품 설명','가격 표시','옵션 정리'] },
    { name: 'SEO 도우미', cat: 'SEO', icon: 'globe', tone: 'soft',
      desc: '검색 친화적 제목·메타·키워드를 자동 생성하고 점검합니다.',
      strengths: ['메타 태그','키워드','구조화'] },
    { name: '직접 만들기', cat: '커스텀', icon: 'plus', tone: 'soft', custom: true,
      desc: '내 작업 흐름에 맞는 어시스턴트를 정의합니다. 프롬프트·예시 첨부.',
      strengths: [] },
  ];

  return (
    <div className="screen hf-modal-screen">
      {/* Background canvas — slightly dimmed */}
      <div className="hf-bg-canvas">
        <div className="hf-bg-canvas__bar">
          <Wordmark size={18} />
          <div style={{flex:1}}/>
          <SearchPill placeholder="검색" width={240} />
        </div>
        <div className="hf-bg-canvas__body">
          <BrowserFrame url="rosebakery.tistory.com" style={{ width: 720, opacity: 0.75 }}>
            <div className="hf-site">
              <div className="hf-site__nav">
                <div className="hf-site__brand">로즈 베이커리</div>
                <div className="hf-site__menu"><span>홈</span><span>상품</span><span>스토리</span></div>
              </div>
              <ImageSlot h={200} label="HERO" style={{borderRadius:0}}/>
              <div className="hf-site__grid">
                <div className="hf-site__card"><ImageSlot h={100} label="" style={{borderRadius:0}}/></div>
                <div className="hf-site__card"><ImageSlot h={100} label="" style={{borderRadius:0}}/></div>
                <div className="hf-site__card"><ImageSlot h={100} label="" style={{borderRadius:0}}/></div>
                <div className="hf-site__card"><ImageSlot h={100} label="" style={{borderRadius:0}}/></div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Modal scrim */}
      <div className="hf-scrim" />

      {/* MODAL */}
      <div className="hf-modal">
        <div className="hf-modal__head">
          <div>
            <div className="hf-eyebrow" style={{marginBottom: 6}}>AI 어시스턴트</div>
            <h2 className="hf-modal__title">어떤 도움이 필요하신가요?</h2>
            <p className="hf-modal__sub">에이전트 한 명을 선택하면 캔버스 채팅에서 즉시 사용할 수 있어요.</p>
          </div>
          <button className="hf-icon-btn hf-icon-btn--lg" aria-label="close">
            <Icon name="close" size={22} color="#7c828a"/>
          </button>
        </div>

        <div className="hf-modal__filters">
          <Chip active tone="soft">전체 <span style={{opacity:0.6, marginLeft:4}}>6</span></Chip>
          <Chip tone="soft">글쓰기</Chip>
          <Chip tone="soft">디자인</Chip>
          <Chip tone="soft">상품</Chip>
          <Chip tone="soft">SEO</Chip>
          <Chip tone="soft">커스텀</Chip>
          <div style={{flex:1}}/>
          <SearchPill placeholder="에이전트 검색" width={200} />
        </div>

        <div className="hf-agent-grid">
          {agents.map((a, i) => (
            <div key={i} className={'hf-agent-card ' + (a.active ? 'hf-agent-card--active' : '') + (a.custom ? ' hf-agent-card--custom' : '')}>
              <div className="hf-agent-card__top">
                <AssetGlyph
                  label={<Icon name={a.icon} size={20} color={a.tone === 'blue' ? '#fff' : '#0a0b0d'}/>}
                  size={48}
                  tone={a.tone}
                />
                {a.active && <BadgePill tone="blue">사용 중</BadgePill>}
              </div>
              <div className="hf-agent-card__name">{a.name}</div>
              <div className="hf-agent-card__cat">{a.cat} · Solar 3</div>
              <p className="hf-agent-card__desc">{a.desc}</p>
              {a.strengths.length > 0 && (
                <div className="hf-agent-card__tags">
                  {a.strengths.map((s, j) => (
                    <span key={j} className="hf-mini-tag">{s}</span>
                  ))}
                </div>
              )}
              {a.custom && (
                <div className="hf-agent-card__cta">
                  <Button variant="outline-light" size="sm" icon={<Icon name="plus" size={14}/>}>만들기</Button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hf-modal__foot">
          <div className="hf-modal__foot-meta">
            <Icon name="sparkleSm" size={16} color="#0052ff"/>
            <span>모든 에이전트는 <strong>Solar 3</strong>를 기반으로 작동합니다. 한국어 최적화 모델.</span>
          </div>
          <div className="hf-modal__foot-actions">
            <Button variant="secondary-light">취소</Button>
            <Button variant="primary" iconRight={<Icon name="arrowRight" size={16} color="#fff"/>}>카피라이터로 시작</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.HiFi_S4 = HiFi_S4;
