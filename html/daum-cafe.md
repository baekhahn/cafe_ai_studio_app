---
version: alpha
name: Daum Cafe Design System
description: A Korean community-portal design language for Daum Cafe — calm, monochrome-first, and content-led. The light canvas is pure white with soft near-white elevation bands (`#f8f8f8` / `#fbfbfb`); type runs Pretendard at a tight 4-step title scale. The single brand voltage is Cafe Red (`#ed3e49`), spent sparingly on ranking numbers, the active menu, the brand mark, "up" status, and selected tabs — while primary action buttons stay pure black (`#000000`) pills, signaling a quiet utilitarian confidence rather than a loud brand. Blue (`#4881f7`) carries "down"/secondary-information accents. Depth comes from card-on-surface layering and 8/12/16px radii, never decorative shadow. Dark mode is a full re-theme onto a true-black canvas (`#000000`) with layered `#202124` / `#252629` surfaces, a softened red (`#db5353`) and a vivid blue (`#007aff`).

colors:
  primary: "#ed3e49"
  primary-hover: "#c83942"
  primary-pressed: "#b3323a"
  primary-disabled: "#aeaeb2"
  accent-blue: "#4881f7"
  ink-button: "#000000"
  ink-button-hover: "#333333"
  ink-button-pressed: "#222222"
  canvas: "#ffffff"
  surface-primary: "#f8f8f8"
  surface-secondary: "#fbfbfb"
  surface-hover: "#f6f6f6"
  surface-pressed: "#f0f0f0"
  hairline: "#f6f6f6"
  hairline-soft: "#0000001a"
  text-primary: "#000000"
  text-secondary: "#333333"
  text-body: "#697080"
  text-muted: "#8c92a1"
  on-primary: "#ffffff"
  on-ink: "#ffffff"
  semantic-up: "#ed3e49"
  semantic-down: "#4881f7"
  semantic-neutral: "#aeaeb2"

colors-dark:
  primary: "#db5353"
  primary-disabled: "#aeaeb2"
  accent-blue: "#007aff"
  canvas: "#000000"
  surface-primary: "#252629"
  surface-secondary: "#202124"
  text-primary: "#ffffff"
  text-secondary: "#dddddd"
  text-body: "#a5a5ad"
  text-muted: "#67676d"
  semantic-up: "#db5353"
  semantic-down: "#007aff"
  semantic-neutral: "#aeaeb2"

typography:
  display-md:
    fontFamily: "'Pretendard', -apple-system, system-ui, 'Segoe UI', Roboto, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    usage: "메인 섹션 타이틀 / 주요 콘텐츠 영역 헤딩"
  title-lg:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    usage: "메인 콘텐츠 제목 / 대표 게시글 제목"
  title-md:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    usage: "카드형 리스트 제목 / 랭킹 콘텐츠 제목 / 대표 카페명"
  title-sm:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    usage: "소형 카드 제목 / 썸네일 카드 제목 / 트렌드 키워드"
  body-md:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    usage: "일반 본문 / 콘텐츠·게시글 설명 / 보조 링크 / 더보기"
  button-md:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    usage: "주요 버튼 / CTA 버튼"
  caption-md:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    usage: "메타 정보 / 상태 텍스트"
  caption-strong:
    fontFamily: "'Pretendard', sans-serif"
    fontSize: 10px
    fontWeight: 600
    lineHeight: 16px
    usage: "상태 뱃지 / 강조 라벨"

rounded:
  sm: 8px      # 가장 안정적인 R값. 인풋, 선택, 레이어, 탭 등 보편적으로 사용
  md: 12px     # height >= 60 인 요소 / 더 라운드한 디자인
  lg: 16px     # 카드형, 모달 UI
  pill: 100px  # 버튼
  full: 9999px # 원형 아바타

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  base: 16px
  md: 20px
  lg: 24px
  xl: 32px

components:
  button-primary:
    backgroundColor: "{colors.ink-button}"
    textColor: "{colors.on-ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    height: 36px
  button-primary-hover:
    backgroundColor: "{colors.ink-button-hover}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
  button-primary-pressed:
    backgroundColor: "{colors.ink-button-pressed}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
  button-primary-with-icon:
    backgroundColor: "{colors.ink-button}"
    textColor: "{colors.on-ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    height: 36px
    icon: chevron-right
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.hairline}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    height: 36px
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
  button-secondary-pressed:
    backgroundColor: "{colors.surface-pressed}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
  button-small:
    backgroundColor: "{colors.ink-button}"
    textColor: "{colors.on-ink}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.pill}"
    height: 24px
  tab-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    height: 36px
  tab-selected-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  tab-selected-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  tab:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-secondary}"
    borderColor: "{colors.hairline}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    height: 36px
  tab-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
  tab-pressed:
    backgroundColor: "{colors.surface-pressed}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
  trend-rank-row:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.sm}"
    rankColor: "{colors.primary}"
    padding: 16px 20px
  ranking-list-card:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.lg}"
    padding: 20px
  ranking-row-rank:
    textColor: "{colors.primary}"
    typography: "{typography.title-md}"
  ranking-row-meta:
    textColor: "{colors.text-muted}"
    typography: "{typography.caption-md}"
  ranking-row-avatar:
    rounded: "{rounded.full}"
    size: 40px
  status-up:
    textColor: "{colors.semantic-up}"
    typography: "{typography.caption-strong}"
    icon: caret-up
  status-down:
    textColor: "{colors.semantic-down}"
    typography: "{typography.caption-strong}"
    icon: caret-down
  status-neutral:
    textColor: "{colors.semantic-neutral}"
    typography: "{typography.caption-strong}"
    icon: dash
  notice-card:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-body}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 20px
  cafe-card:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
    avatarRounded: "{rounded.full}"
    metaColor: "{colors.text-muted}"
  create-cafe-card:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
    icon: plus
  feed-featured-card:
    backgroundColor: "{colors.surface-primary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-md}"
    rounded: "{rounded.lg}"
    padding: 20px
  feed-thumb-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.sm}"
    metaColor: "{colors.text-muted}"
  feed-list-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title-sm}"
    descriptionColor: "{colors.text-body}"
    metaColor: "{colors.text-muted}"
    thumbRounded: "{rounded.sm}"
    padding: 16px 0
  empty-state:
    backgroundColor: "{colors.surface-secondary}"
    titleColor: "{colors.text-primary}"
    titleTypography: "{typography.title-sm}"
    bodyColor: "{colors.text-muted}"
    bodyTypography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  input-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    placeholderColor: "{colors.text-muted}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
    counterColor: "{colors.text-muted}"
  input-error:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.primary}"
    helperColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
  search-input:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 48px
    leadingIcon: search
    trailingIcon: clear
  badge:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.text-muted}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
  badge-new:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.caption-strong}"
---

## Overview

다음 카페(Daum Cafe) 서비스 전반에 사용하는 디자인 시스템입니다. 컬러, 타이포그래피, 컴포넌트, 인터랙션 규칙을 정의합니다. 위 frontmatter 토큰이 authoritative 값이며, 모든 수치는 `카페AI_Center` Figma 파일에서 추출했습니다.

라이트/다크 모드는 한 시스템으로 통합되어 있습니다. `colors`(라이트)와 `colors-dark`(다크) 두 토큰 세트를 가지며, `typography` / `rounded` / `spacing` / `components` 는 두 모드가 공유합니다. 컴포넌트의 색상은 시맨틱 토큰(`{colors.*}`)을 참조하므로, 활성 모드의 토큰 세트만 바꾸면 동일 컴포넌트가 양쪽 모드에 적용됩니다.

## 핵심 규칙

- **브랜드 보이스 = 단색 + 절제된 빨강.** Cafe Red(`#ed3e49`)는 랭킹 숫자 · 활성 메뉴 · 브랜드 로고 · 상승 상태 · 선택된 탭에만 사용합니다. 주요 액션 버튼은 빨강이 아니라 **검정(`#000000`) pill** 입니다.
- **상태 색.** 상승/긍정 = `semantic-up`(빨강), 하락/부정 = `semantic-down`(파랑), 변동없음 = `semantic-neutral`(회색).
- **radius.** 인풋·탭·썸네일 = `sm(8px)`, 카드·모달 = `lg(16px)`, 버튼 = `pill(100px)`, 아바타 = `full`.
- **탭은 pill 이 아니라 8px radius** 입니다. (버튼만 pill)

## 폰트

- 본 시스템은 **Pretendard** 를 사용합니다. Pretendard 는 무료 웹폰트이므로 Coinbase 사례와 달리 대체폰트 매핑이 필요 없습니다.
- 사용 우선순위: `'Pretendard'` → `-apple-system` → `system-ui` → sans-serif.

## 출처

- Light mode: Figma `카페AI_Center` node `4026:2308`
- Dark mode: Figma `카페AI_Center` node `4026:2836`
- file: `F82btsY5XAFy4Tb5HmopNT`
