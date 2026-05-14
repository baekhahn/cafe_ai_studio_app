// Hi-Fi S2 — 스튜디오 캔버스 (V1: 좌 채팅 + 우 캔버스)

function HiFi_S2() {
  return (
    <div className="screen">
      {/* TOP BAR — slim editor chrome */}
      <div className="hf-editor-bar">
        <div className="hf-editor-bar__left">
          <button className="hf-icon-btn" aria-label="back"><Icon name="arrowLeft" size={20} color="#0a0b0d"/></button>
          <div className="hf-editor-bar__crumb">
            <span className="hf-crumb-soft">사이트</span>
            <Icon name="chevronRight" size={14} color="#a8acb3"/>
            <span className="hf-crumb-strong">우리집 베이커리</span>
          </div>
          <span className="hf-editor-bar__url">rosebakery.tistory.com</span>
          <span className="hf-saved">
            <span className="hf-dot-status" style={{ background: 'var(--semantic-up)' }}/>
            저장됨 · 2분 전
          </span>
        </div>
        <div className="hf-editor-bar__center">
          <div className="hf-device-toggle">
            <button className="hf-device-toggle__btn hf-device-toggle__btn--active"><Icon name="desktop" size={16}/> 데스크탑</button>
            <button className="hf-device-toggle__btn"><Icon name="mobile" size={16}/> 모바일</button>
          </div>
        </div>
        <div className="hf-editor-bar__right">
          <Button variant="secondary-light" size="sm" icon={<Icon name="undo" size={16} color="#0a0b0d"/>}>되돌리기</Button>
          <Button variant="secondary-light" size="sm" icon={<Icon name="eye" size={16} color="#0a0b0d"/>}>미리보기</Button>
          <Button variant="primary" size="md">적용 → 공개</Button>
        </div>
      </div>

      <div className="hf-editor-body">
        {/* LEFT CHAT RAIL */}
        <aside className="hf-chat">
          <div className="hf-chat__head">
            <div className="hf-chat__title">
              <div className="hf-chat__icon"><Icon name="sparkle" size={16} color="#fff"/></div>
              <div>
                <div className="hf-chat__name">AI 어시스턴트</div>
                <div className="hf-chat__sub">Solar 3 · 한국어 최적화</div>
              </div>
            </div>
            <button className="hf-icon-btn" aria-label="settings"><Icon name="more" size={18} color="#7c828a"/></button>
          </div>

          <div className="hf-chat__feed">
            {/* user turn */}
            <div className="hf-msg hf-msg--user">
              <div className="hf-msg__bubble hf-msg__bubble--user">
                포트폴리오 느낌으로, 사진 크게 보여주고 싶어
              </div>
              <div className="hf-msg__time">14:21</div>
            </div>

            {/* AI quiz card */}
            <div className="hf-msg">
              <div className="hf-msg__who">
                <div className="hf-chat__icon" style={{width: 22, height: 22}}><Icon name="sparkle" size={12} color="#fff"/></div>
                <span>AI 어시스턴트</span>
              </div>
              <div className="hf-msg__bubble">
                <div className="hf-quiz">
                  <div className="hf-quiz__intro">몇 가지만 정해주시면 시안을 만들어드릴게요.</div>

                  <div className="hf-quiz__group">
                    <div className="hf-quiz__label">색감</div>
                    <div className="hf-swatch-row">
                      <button className="hf-swatch hf-swatch--active">
                        <span className="hf-swatch__chip" style={{ background:'#efe7d6'}}/>
                        <span className="hf-swatch__name">웜 뉴트럴</span>
                      </button>
                      <button className="hf-swatch">
                        <span className="hf-swatch__chip" style={{ background:'#dbe4ea'}}/>
                        <span className="hf-swatch__name">쿨 뉴트럴</span>
                      </button>
                      <button className="hf-swatch">
                        <span className="hf-swatch__chip" style={{ background:'#0a0b0d'}}/>
                        <span className="hf-swatch__name">딥 모노</span>
                      </button>
                    </div>
                  </div>

                  <div className="hf-quiz__group">
                    <div className="hf-quiz__label">본문 폭</div>
                    <div className="hf-segchips">
                      <Chip size="sm">좁게</Chip>
                      <Chip size="sm" active>보통</Chip>
                      <Chip size="sm">풀폭</Chip>
                    </div>
                  </div>

                  <div className="hf-quiz__group">
                    <div className="hf-quiz__label">카드 밀도</div>
                    <div className="hf-segchips">
                      <Chip size="sm">적게</Chip>
                      <Chip size="sm" active>보통</Chip>
                      <Chip size="sm">많이</Chip>
                    </div>
                  </div>

                  <div className="hf-quiz__cta">
                    <Button variant="primary" size="sm" iconRight={<Icon name="arrowRight" size={14} color="#fff"/>}>이대로 만들기</Button>
                    <button className="hf-link-btn">자유 입력</button>
                  </div>
                </div>
              </div>
              <div className="hf-msg__time">14:21</div>
            </div>

            {/* user turn 2 */}
            <div className="hf-msg hf-msg--user">
              <div className="hf-msg__bubble hf-msg__bubble--user">
                색을 더 차분하게 해줘
              </div>
              <div className="hf-msg__time">14:23</div>
            </div>

            {/* AI completion */}
            <div className="hf-msg">
              <div className="hf-msg__who">
                <div className="hf-chat__icon" style={{width: 22, height: 22}}><Icon name="sparkle" size={12} color="#fff"/></div>
                <span>AI 어시스턴트</span>
              </div>
              <div className="hf-msg__bubble">
                <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
                  <Icon name="check" size={16} color="#05b169"/>
                  <span style={{fontWeight:600, fontSize:14}}>팔레트 3곳 변경 완료</span>
                </div>
                <div className="hf-diff">
                  <div className="hf-diff__row">
                    <span className="hf-diff__label">배경</span>
                    <span className="hf-diff__chip" style={{background:'#fcf8f0'}}/>
                    <Icon name="arrowRight" size={12} color="#7c828a"/>
                    <span className="hf-diff__chip" style={{background:'#f6f4ef'}}/>
                  </div>
                  <div className="hf-diff__row">
                    <span className="hf-diff__label">액센트</span>
                    <span className="hf-diff__chip" style={{background:'#d97757'}}/>
                    <Icon name="arrowRight" size={12} color="#7c828a"/>
                    <span className="hf-diff__chip" style={{background:'#9a6a52'}}/>
                  </div>
                  <div className="hf-diff__row">
                    <span className="hf-diff__label">제목</span>
                    <span className="hf-diff__chip" style={{background:'#1c1c1a'}}/>
                    <Icon name="arrowRight" size={12} color="#7c828a"/>
                    <span className="hf-diff__chip" style={{background:'#2a2825'}}/>
                  </div>
                </div>
                <div className="hf-msg__actions">
                  <button className="hf-msg__action">되돌리기</button>
                  <button className="hf-msg__action">다시 시도</button>
                  <button className="hf-msg__action">변경 이력</button>
                </div>
              </div>
              <div className="hf-msg__time">14:23</div>
            </div>
          </div>

          <div className="hf-chat__input">
            <div className="hf-chat__input-inner">
              <button className="hf-input-icon"><Icon name="plus" size={18} color="#7c828a"/></button>
              <input className="hf-input" placeholder="고치고 싶은 부분을 적어주세요…" />
              <button className="hf-send"><Icon name="send" size={16} color="#fff"/></button>
            </div>
            <div className="hf-chat__hints">
              <Chip size="sm" tone="outline">＠카피라이터</Chip>
              <Chip size="sm" tone="outline">＃이미지 교체</Chip>
              <Chip size="sm" tone="outline">⌘K 명령 팔레트</Chip>
            </div>
          </div>
        </aside>

        {/* RIGHT CANVAS */}
        <main className="hf-canvas">
          <div className="hf-canvas__bar">
            <div className="hf-canvas__tabs">
              <button className="hf-canvas__tab hf-canvas__tab--active">홈</button>
              <button className="hf-canvas__tab">상품 목록</button>
              <button className="hf-canvas__tab">상품 상세</button>
              <button className="hf-canvas__tab">소개</button>
              <button className="hf-canvas__tab hf-canvas__tab--add"><Icon name="plus" size={14}/></button>
            </div>
            <div className="hf-canvas__zoom">
              <button className="hf-zoom-btn">－</button>
              <span>100%</span>
              <button className="hf-zoom-btn">＋</button>
            </div>
          </div>

          <div className="hf-canvas__stage">
            <BrowserFrame url="rosebakery.tistory.com" style={{ width: '90%', maxWidth: 1080 }}>
              {/* Site preview — light bakery shop */}
              <div className="hf-site">
                <div className="hf-site__nav">
                  <div className="hf-site__brand">로즈 베이커리</div>
                  <div className="hf-site__menu">
                    <span>홈</span><span>상품</span><span>스토리</span><span>매장</span>
                  </div>
                  <div className="hf-site__cart"><Icon name="cart" size={18}/></div>
                </div>
                <div className="hf-site__hero">
                  <ImageSlot h={280} label="HERO PHOTO" style={{ borderRadius: 0 }} />
                  <div className="hf-site__hero-text">
                    <div className="hf-site__eyebrow">계절 한정</div>
                    <h2 className="hf-site__h1">매일 새벽,<br/>구워낸 그대로.</h2>
                    <button className="hf-site__cta">시그니처 보기</button>
                  </div>
                </div>
                <div className="hf-site__grid">
                  {['크루아상','캄파뉴','시나몬 롤','치즈 브레드'].map((p, i) => (
                    <div className="hf-site__card" key={i}>
                      <ImageSlot h={140} label="" style={{borderRadius:0}}/>
                      <div className="hf-site__card-body">
                        <div className="hf-site__pname">{p}</div>
                        <div className="hf-site__price">₩{[4800,9200,5400,6800][i].toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserFrame>
          </div>
        </main>
      </div>
    </div>
  );
}

window.HiFi_S2 = HiFi_S2;
