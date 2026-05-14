// Hi-Fi UI primitives — Coinbase-derived editorial system from design.md
// Inter substitutes CoinbaseDisplay/Sans; JetBrains Mono substitutes CoinbaseMono.

const { useState } = React;

// ─── BUTTON ─────────────────────────────────────────────────────────────────
function Button({ variant = 'primary', size = 'md', children, icon, iconRight, onClick, disabled, style }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    borderRadius: 100,
    fontFamily: 'var(--ui)',
    fontWeight: 600,
    letterSpacing: '-0.005em',
    whiteSpace: 'nowrap',
    transition: 'background .12s, color .12s, transform .08s',
    outline: 'none',
  };
  const sizeMap = {
    sm: { padding: '6px 14px', height: 32, fontSize: 13 },
    md: { padding: '10px 20px', height: 44, fontSize: 15 },
    lg: { padding: '14px 28px', height: 56, fontSize: 16 },
  };
  const variantMap = {
    primary: { background: disabled ? 'var(--primary-disabled)' : 'var(--accent)', color: '#fff' },
    'secondary-light': { background: 'var(--surface-strong)', color: 'var(--ink)' },
    'secondary-dark': { background: 'var(--surface-dark-elev)', color: '#fff' },
    'outline-dark': { background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' },
    'outline-light': { background: 'transparent', color: 'var(--ink)', border: '1px solid var(--hairline)' },
    text: { background: 'transparent', color: 'var(--accent)', padding: 0, height: 'auto' },
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizeMap[size], ...variantMap[variant], ...(variant === 'text' ? { padding: 0, height: 'auto' } : {}), ...(style || {}) }}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}

// ─── CHIP / BADGE ──────────────────────────────────────────────────────────
function Chip({ children, active, size = 'md', tone = 'soft', onClick, style }) {
  const tones = {
    soft:   { bg: active ? 'var(--ink)' : 'var(--surface-strong)', fg: active ? '#fff' : 'var(--ink)' },
    blue:   { bg: 'var(--accent)', fg: '#fff' },
    outline:{ bg: 'transparent', fg: 'var(--ink)', border: '1px solid var(--hairline)' },
    up:     { bg: 'transparent', fg: 'var(--semantic-up)' },
    down:   { bg: 'transparent', fg: 'var(--semantic-down)' },
  };
  const t = tones[tone] || tones.soft;
  const sizes = {
    sm: { padding: '3px 10px', fontSize: 11 },
    md: { padding: '5px 14px', fontSize: 13 },
  };
  return (
    <span onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      borderRadius: 100,
      fontFamily: 'var(--ui)',
      fontWeight: 600,
      letterSpacing: '-0.005em',
      cursor: onClick ? 'pointer' : 'default',
      background: t.bg, color: t.fg,
      border: t.border || 'none',
      ...sizes[size],
      ...(style || {}),
    }}>{children}</span>
  );
}

// ─── BADGE-PILL (uppercase caption) ────────────────────────────────────────
function BadgePill({ children, tone = 'soft' }) {
  const bg = tone === 'blue' ? 'var(--accent)' : 'var(--surface-strong)';
  const fg = tone === 'blue' ? '#fff' : 'var(--ink)';
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: 100,
      background: bg,
      color: fg,
      fontFamily: 'var(--ui)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    }}>{children}</span>
  );
}

// ─── CARD ──────────────────────────────────────────────────────────────────
function Card({ children, tone = 'light', padding = 32, style }) {
  const tones = {
    light: { background: 'var(--canvas)', color: 'var(--ink)', border: '1px solid var(--hairline)' },
    soft:  { background: 'var(--surface-soft)', color: 'var(--ink)', border: '1px solid transparent' },
    dark:  { background: 'var(--surface-dark-elev)', color: '#fff', border: '1px solid rgba(255,255,255,0.06)' },
  };
  return (
    <div style={{
      borderRadius: 24,
      padding,
      ...tones[tone],
      ...(style || {}),
    }}>{children}</div>
  );
}

// ─── ICON (lightweight SVG glyphs — geometric, minimal) ────────────────────
function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.6 }) {
  const s = { width: size, height: size, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 };
  const p = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    search: <><circle cx="10" cy="10" r="6" {...p}/><path d="M14.5 14.5L19 19" {...p}/></>,
    plus: <><path d="M12 5v14M5 12h14" {...p}/></>,
    arrowLeft: <><path d="M19 12H5M5 12l6-6M5 12l6 6" {...p}/></>,
    arrowRight: <><path d="M5 12h14M14 6l6 6-6 6" {...p}/></>,
    chevronDown: <><path d="M6 9l6 6 6-6" {...p}/></>,
    chevronRight: <><path d="M9 6l6 6-6 6" {...p}/></>,
    more: <><circle cx="5" cy="12" r="1.4" fill={color} stroke="none"/><circle cx="12" cy="12" r="1.4" fill={color} stroke="none"/><circle cx="19" cy="12" r="1.4" fill={color} stroke="none"/></>,
    close: <><path d="M6 6l12 12M18 6L6 18" {...p}/></>,
    settings: <><circle cx="12" cy="12" r="3" {...p}/><path d="M12 1v4M12 19v4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M1 12h4M19 12h4M4.2 19.8L7 17M17 7l2.8-2.8" {...p}/></>,
    send: <><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" {...p}/></>,
    sparkle: <><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" {...p}/></>,
    desktop: <><rect x="3" y="4" width="18" height="13" rx="2" {...p}/><path d="M9 21h6M12 17v4" {...p}/></>,
    mobile: <><rect x="7" y="3" width="10" height="18" rx="2" {...p}/><path d="M11 17h2" {...p}/></>,
    undo: <><path d="M3 12a9 9 0 1 1 3 6.7M3 12V6M3 12h6" {...p}/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" {...p}/><circle cx="8.5" cy="8.5" r="1.5" {...p}/><path d="M21 15l-5-5L5 21" {...p}/></>,
    folder: <><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" {...p}/></>,
    grid: <><rect x="3" y="3" width="8" height="8" rx="1" {...p}/><rect x="13" y="3" width="8" height="8" rx="1" {...p}/><rect x="3" y="13" width="8" height="8" rx="1" {...p}/><rect x="13" y="13" width="8" height="8" rx="1" {...p}/></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" {...p}/></>,
    home: <><path d="M3 11l9-8 9 8M5 10v10h14V10" {...p}/></>,
    trash: <><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" {...p}/></>,
    tag: <><path d="M20 12l-8 8a2 2 0 0 1-3 0l-7-7V4h9l9 8z" {...p}/><circle cx="7.5" cy="7.5" r="1.2" {...p}/></>,
    user: <><circle cx="12" cy="8" r="4" {...p}/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" {...p}/></>,
    globe: <><circle cx="12" cy="12" r="9" {...p}/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" {...p}/></>,
    type: <><path d="M4 7V5h16v2M9 5v14M15 5v14M7 19h4M13 19h4" {...p}/></>,
    palette: <><path d="M12 22a10 10 0 1 1 10-10c0 3-2 4-4 4h-3a2 2 0 0 0-2 2c0 1 1 2 1 3s-1 1-2 1z" {...p}/><circle cx="6.5" cy="11" r="1" fill={color} stroke="none"/><circle cx="9" cy="6.5" r="1" fill={color} stroke="none"/><circle cx="14.5" cy="5.5" r="1" fill={color} stroke="none"/><circle cx="17.5" cy="9" r="1" fill={color} stroke="none"/></>,
    layout: <><rect x="3" y="3" width="18" height="18" rx="2" {...p}/><path d="M3 9h18M9 21V9" {...p}/></>,
    sparkleSm: <><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" {...p}/></>,
    check: <><path d="M5 12l5 5L20 7" {...p}/></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5M12 3l-5 5M12 3v12" {...p}/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" {...p}/><circle cx="12" cy="12" r="3" {...p}/></>,
    cart: <><circle cx="9" cy="20" r="1.5" {...p}/><circle cx="18" cy="20" r="1.5" {...p}/><path d="M2 3h3l3 12h11l3-9H6" {...p}/></>,
    book: <><path d="M4 4h7a4 4 0 0 1 4 4v12M20 4h-5a4 4 0 0 0-4 4M4 4v15a1 1 0 0 0 1 1h6M20 4v15a1 1 0 0 1-1 1h-6" {...p}/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" {...p}/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20" {...p}/></>,
    layers: <><path d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5" {...p}/></>,
    star: <><path d="M12 2l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1 3-7z" {...p}/></>,
  };
  return <svg viewBox="0 0 24 24" style={s} aria-hidden="true">{paths[name] || null}</svg>;
}

// ─── ASSET GLYPH (circular plate w/ initial or icon) ───────────────────────
function AssetGlyph({ label, size = 40, tone = 'blue' }) {
  const tones = {
    blue:   { bg: 'var(--accent)', fg: '#fff' },
    soft:   { bg: 'var(--surface-strong)', fg: 'var(--ink)' },
    yellow: { bg: 'var(--accent-yellow)', fg: 'var(--ink)' },
    dark:   { bg: 'var(--ink)', fg: '#fff' },
  };
  const t = tones[tone] || tones.blue;
  return (
    <span style={{
      width: size, height: size,
      borderRadius: '50%',
      background: t.bg,
      color: t.fg,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--ui)',
      fontWeight: 600,
      fontSize: size * 0.4,
      letterSpacing: '-0.01em',
      flexShrink: 0,
    }}>{label}</span>
  );
}

// ─── WORDMARK ──────────────────────────────────────────────────────────────
function Wordmark({ size = 22 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span style={{
        width: size + 6, height: size + 6,
        background: 'var(--accent)',
        borderRadius: 8,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 700,
        fontFamily: 'var(--ui)',
        fontSize: size * 0.7,
        letterSpacing: '-0.02em',
      }}>A</span>
      <span style={{
        fontFamily: 'var(--ui)',
        fontSize: size,
        fontWeight: 600,
        letterSpacing: '-0.02em',
        color: 'var(--ink)',
      }}>AXZ Studio</span>
    </div>
  );
}

// ─── SEARCH PILL ───────────────────────────────────────────────────────────
function SearchPill({ placeholder = '검색', width = 280, kbd, dark }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      width,
      height: 44,
      padding: '0 16px',
      borderRadius: 100,
      background: dark ? 'var(--surface-dark-elev)' : 'var(--surface-strong)',
      color: dark ? 'var(--on-dark-soft)' : 'var(--ink-muted)',
    }}>
      <Icon name="search" size={18} color={dark ? '#a8acb3' : '#7c828a'} />
      <span style={{ fontFamily: 'var(--ui)', fontSize: 14, flex: 1 }}>{placeholder}</span>
      {kbd && <span style={{
        fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 500,
        padding: '2px 6px',
        background: dark ? 'rgba(255,255,255,0.06)' : 'var(--canvas)',
        border: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid var(--hairline)',
        borderRadius: 6,
        color: dark ? 'var(--on-dark-soft)' : 'var(--ink-muted)',
      }}>⌘K</span>}
    </div>
  );
}

// ─── PRODUCT-UI BROWSER FRAME ──────────────────────────────────────────────
// Renders a child as if it's inside a browser window (used as preview chrome)
function BrowserFrame({ url, children, dark, style }) {
  return (
    <div style={{
      border: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid var(--hairline)',
      borderRadius: 16,
      overflow: 'hidden',
      background: dark ? 'var(--surface-dark-elev)' : 'var(--canvas)',
      boxShadow: dark ? '0 24px 60px rgba(0,0,0,0.3)' : '0 8px 24px rgba(10,11,13,0.06)',
      ...(style || {}),
    }}>
      <div style={{
        height: 36,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 14px',
        borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid var(--hairline)',
        background: dark ? 'var(--surface-dark)' : 'var(--surface-soft)',
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: dark ? '#3a3d44' : '#dee1e6' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: dark ? '#3a3d44' : '#dee1e6' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: dark ? '#3a3d44' : '#dee1e6' }} />
        </div>
        <div style={{
          flex: 1,
          height: 22,
          padding: '0 12px',
          borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.04)' : 'var(--canvas)',
          border: dark ? '1px solid rgba(255,255,255,0.04)' : '1px solid var(--hairline)',
          fontFamily: 'var(--mono)',
          fontSize: 11,
          color: dark ? 'var(--on-dark-soft)' : 'var(--ink-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', border: '1px solid currentColor' }} />
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

// Image placeholder — striped, with optional caption
function ImageSlot({ w, h, label, ratio, style }) {
  return (
    <div style={{
      width: w || '100%',
      height: h,
      aspectRatio: ratio,
      background: 'linear-gradient(135deg, var(--surface-strong) 0%, var(--surface-soft) 100%)',
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--muted-soft)',
      fontFamily: 'var(--mono)',
      fontSize: 11,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      position: 'relative',
      overflow: 'hidden',
      ...(style || {}),
    }}>
      <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(135deg, transparent 0 14px, rgba(10,11,13,0.025) 14px 15px)',
      }} />
    </div>
  );
}

Object.assign(window, { Button, Chip, BadgePill, Card, Icon, AssetGlyph, Wordmark, SearchPill, BrowserFrame, ImageSlot });
