// Hi-Fi S3 — AI 채팅 인터페이스 (V2: 콕 집어 인라인 편집)

function HiFi_S3() {
  return (
    <div className="screen">
      {/* TOP BAR (same editor chrome, simplified) */}
      <div className="hf-editor-bar">
        <div className="hf-editor-bar__left">
          <button className="hf-icon-btn" aria-label="back"><Icon name="arrowLeft" size={20} color="#0a0b0d"/></button>
          <div className="hf-editor-bar__crumb">
            <span className="hf-crumb-soft">사이트</span>
            <Icon name="chevronRight" size={14} color="#a8acb3"/>
            <span className="hf-crumb-strong">우리집 베이커리</span>
          </div>
          <span className="hf-editor-bar__url">rosebakery.tistory.com</span>
          <BadgePill tone="blue">편집 중</BadgePill>
        </div>
        <div className="hf-editor-bar__center">
          <div className="hf-device-toggle">
            <button className="hf-device-toggle__btn hf-device-toggle__btn--active"><Icon name="desktop" size={16}/> 데스크탑</button>
            <button className="hf-device-toggle__btn"><Icon name="mobile" size={16}/> 모바일</button>
          </div>
        </div>
        <div className="hf-editor-bar__right">
          <Button variant="secondary-light" size="sm" icon={<Icon name="undo" size={16} color="#0a0b0d"/>}>되돌리기</Button>
          <Button variant="primary" size="md">적용 → 공개</Button>
        </div>
      </div>

      <div className="hf-editor-body hf-editor-body--no-rail">
        {/* CANVAS (full width, no left chat rail) */}
        <main className="hf-canvas hf-canvas--wide">
          <div className="hf-canvas__bar">
            <div className="hf-canvas__tabs">
              <button className="hf-canvas__tab hf-canvas__tab--active">홈</button>
              <button className="hf-canvas__tab">상품 목록</button>
              <button className="hf-canvas__tab">상품 상세</button>
              <button className="hf-canvas__tab">소개</button>
            </div>
            <div className="hf-canvas__breadcrumb">
              <span style={{color:'var(--muted-soft)'}}>홈 ▸ 섹션 ▸</span>
              <span style={{color:'var(--ink)', fontWeight:600, marginLeft:4}}>히어로</span>
            </div>
          </div>

          <div className="hf-canvas__stage">
            <BrowserFrame url="rosebakery.tistory.com" style={{ width: '85%', maxWidth: 1000, position: 'relative' }}>
              <div className="hf-site">
                <div className="hf-site__nav">
                  <div className="hf-site__brand">로즈 베이커리</div>
                  <div className="hf-site__menu">
                    <span>홈</span><span>상품</span><span>스토리</span><span>매장</span>
                  </div>
                  <div className="hf-site__cart"><Icon name="cart" size={18}/></div>
                </div>
                {/* HERO — selected */}
                <div className="hf-site__hero hf-selected" data-label="히어로 섹션">
                  <ImageSlot h={300} label="HERO PHOTO" style={{ borderRadius: 0 }} />
                  <div className="hf-site__hero-text">
                    <div className="hf-site__eyebrow">계절 한정</div>
                    <h2 className="hf-site__h1">매일 새벽,<br/>구워낸 그대로.</h2>
                    <button className="hf-site__cta">시그니처 보기</button>
                  </div>
                  <div className="hf-selected__tag">히어로 섹션 · 1/4</div>
                  {/* corner handles */}
                  <span className="hf-handle" style={{top:-5, left:-5}}/>
                  <span className="hf-handle" style={{top:-5, right:-5}}/>
                  <span className="hf-handle" style={{bottom:-5, left:-5}}/>
                  <span className="hf-handle" style={{bottom:-5, right:-5}}/>
                </div>

                <div className="hf-site__grid" style={{ opacity: 0.55 }}>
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

            {/* INLINE CHAT POPOVER */}
            <div className="hf-popover">
              <div className="hf-popover__head">
                <div className="hf-popover__title">
                  <div className="hf-chat__icon" style={{width: 24, height: 24}}><Icon name="sparkle" size={14} color="#fff"/></div>
                  <div>
                    <div className="hf-popover__label">히어로 편집</div>
                    <div className="hf-popover__sub">선택된 요소에 적용됩니다</div>
                  </div>
                </div>
                <button className="hf-icon-btn"><Icon name="close" size={18} color="#7c828a"/></button>
              </div>

              <div className="hf-popover__quick">
                <div className="hf-popover__group-label">빠른 변경</div>
                <div className="hf-popover__chips">
                  <button className="hf-action-chip"><Icon name="image" size={14}/> 큰 이미지로</button>
                  <button className="hf-action-chip"><Icon name="layout" size={14}/> 좌우 분할</button>
                  <button className="hf-action-chip"><Icon name="palette" size={14}/> 영상 배경</button>
                  <button className="hf-action-chip"><Icon name="type" size={14}/> 카피 다듬기</button>
                  <button className="hf-action-chip"><Icon name="layers" size={14}/> 더 미니멀하게</button>
                  <button className="hf-action-chip hf-action-chip--danger"><Icon name="trash" size={14}/> 제거</button>
                </div>
              </div>

              <div className="hf-popover__suggest">
                <div className="hf-popover__group-label">AI 제안</div>
                <div className="hf-suggest">
                  <div className="hf-suggest__row">
                    <Icon name="sparkleSm" size={16} color="#0052ff"/>
                    <span className="hf-suggest__text">"히어로를 좌우 분할로 — 좌측 카피, 우측 큰 사진"</span>
                    <span className="hf-suggest__kbd">↵</span>
                  </div>
                  <div className="hf-suggest__row">
                    <Icon name="sparkleSm" size={16} color="#0052ff"/>
                    <span className="hf-suggest__text">"버튼을 더 강조해줘 — 풀폭 CTA로"</span>
                  </div>
                  <div className="hf-suggest__row">
                    <Icon name="sparkleSm" size={16} color="#0052ff"/>
                    <span className="hf-suggest__text">"카피를 가을 시즌 톤으로 바꿔줘"</span>
                  </div>
                </div>
              </div>

              <div className="hf-popover__input">
                <div className="hf-popover__input-inner">
                  <span className="hf-popover__scope">＠히어로</span>
                  <input className="hf-input" placeholder="자유롭게 입력하거나 명령하세요…" autoFocus />
                  <button className="hf-send"><Icon name="send" size={16} color="#fff"/></button>
                </div>
                <div className="hf-popover__hint">
                  <Icon name="sparkle" size={12} color="#7c828a"/>
                  <span>Solar 3로 즉시 미리보기 — 적용 전 확인 가능</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

window.HiFi_S3 = HiFi_S3;
