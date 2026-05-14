// Shared wireframe primitives — sketchy boxes, fake text, annotations.
// All low-fi: thin strokes, no real images.

const { useContext, createContext } = React;

// Density context — controls padding/gap scale
const DensityCtx = createContext('comfortable');
window.DensityCtx = DensityCtx;

const densityScale = (d) => d === 'compact' ? 0.78 : d === 'spacious' ? 1.18 : 1;
window.densityScale = densityScale;

// A wireframe "box" — placeholder rectangle with optional label
function WBox({ children, w, h, label, dashed, fill, style, className }) {
  const s = {
    width: w || '100%',
    height: h || 'auto',
    border: dashed ? '1px dashed var(--ink-muted)' : '1px solid var(--hairline)',
    background: fill || 'var(--canvas)',
    borderRadius: 12,
    padding: 10,
    boxSizing: 'border-box',
    position: 'relative',
    color: 'var(--ink)',
    ...(style || {}),
  };
  return <div className={className} style={s}>{label ? <span className="wf-label">{label}</span> : null}{children}</div>;
}

// A diagonally-striped placeholder for images
function WImage({ w, h, label, style }) {
  const s = {
    width: w || '100%',
    height: h || 80,
    background: 'repeating-linear-gradient(135deg, var(--surface-soft) 0 8px, var(--surface-strong) 8px 9px)',
    border: '1px solid var(--hairline)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--mono)',
    fontSize: 10,
    color: 'var(--ink-muted)',
    textTransform: 'lowercase',
    letterSpacing: 0.4,
    ...(style || {}),
  };
  return <div style={s}>{label || ''}</div>;
}

// Fake text lines (a paragraph)
function FakeText({ lines = 3, width = '100%', lastShort = true, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width, ...(style || {}) }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} style={{
          height: 6,
          background: 'var(--surface-strong)',
          borderRadius: 2,
          width: i === lines - 1 && lastShort ? '62%' : '100%',
        }} />
      ))}
    </div>
  );
}

// Fake heading bar
function FakeHeading({ width = '40%', size = 12, style }) {
  return <div style={{ height: size, width, background: 'var(--ink)', borderRadius: 2, ...(style || {}) }} />;
}

// Sketchy button — PILL geometry per design.md
function WBtn({ children, primary, w, sm, style }) {
  const s = {
    border: primary ? '1px solid var(--accent)' : '1px solid var(--hairline)',
    background: primary ? 'var(--accent)' : 'var(--surface-strong)',
    color: primary ? '#fff' : 'var(--ink)',
    padding: sm ? '4px 10px' : '7px 14px',
    borderRadius: 999,
    fontFamily: 'var(--ui)',
    fontSize: sm ? 10 : 11,
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    width: w,
    justifyContent: 'center',
    cursor: 'default',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.005em',
    ...(style || {}),
  };
  return <span style={s}>{children}</span>;
}

// Sketchy chip — PILL
function WChip({ children, active, style }) {
  return (
    <span style={{
      border: active ? '1px solid var(--ink)' : '1px solid var(--hairline)',
      background: active ? 'var(--ink)' : 'var(--surface-strong)',
      color: active ? '#fff' : 'var(--ink)',
      padding: '3px 10px',
      borderRadius: 999,
      fontFamily: 'var(--ui)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '-0.005em',
      ...(style || {}),
    }}>{children}</span>
  );
}

// A small icon placeholder — geometric primitive shape
function WIcon({ shape = 'square', size = 14, style }) {
  const common = {
    width: size, height: size,
    display: 'inline-block',
    verticalAlign: 'middle',
    ...(style || {}),
  };
  if (shape === 'circle') return <span style={{ ...common, border: '1px solid var(--ink)', borderRadius: '50%' }} />;
  if (shape === 'diamond') return <span style={{ ...common, border: '1px solid var(--ink)', transform: 'rotate(45deg)' }} />;
  if (shape === 'square') return <span style={{ ...common, border: '1px solid var(--ink)', borderRadius: 3 }} />;
  if (shape === 'plus') return (
    <span style={{ ...common, position: 'relative' }}>
      <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1.5, background: 'var(--ink)', transform: 'translateY(-50%)' }} />
      <span style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 1.5, background: 'var(--ink)', transform: 'translateX(-50%)' }} />
    </span>
  );
  if (shape === 'arrow') return (
    <span style={{ ...common, position: 'relative' }}>
      <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1.5, background: 'var(--ink)', transform: 'translateY(-50%)' }} />
      <span style={{ position: 'absolute', right: 0, top: '50%', width: size * 0.45, height: size * 0.45, borderTop: '1.5px solid var(--ink)', borderRight: '1.5px solid var(--ink)', transform: 'translateY(-50%) rotate(45deg)', transformOrigin: 'right center' }} />
    </span>
  );
  if (shape === 'send') return (
    <span style={{ ...common, position: 'relative' }}>
      <span style={{
        position: 'absolute', inset: 0,
        borderLeft: `${size * 0.7}px solid var(--accent)`,
        borderTop: `${size * 0.4}px solid transparent`,
        borderBottom: `${size * 0.4}px solid transparent`,
      }} />
    </span>
  );
  return <span style={common} />;
}

// Annotation marker — handwritten note with arrow
function Anno({ children, x, y, arrow = 'left', maxW = 140, show = true }) {
  if (!show) return null;
  return (
    <div style={{
      position: 'absolute',
      left: x, top: y,
      fontFamily: 'var(--hand)',
      fontSize: 13,
      color: 'var(--accent)',
      lineHeight: 1.15,
      maxWidth: maxW,
      pointerEvents: 'none',
      zIndex: 5,
      display: 'flex',
      alignItems: 'flex-start',
      gap: 4,
    }}>
      {arrow === 'left' && <span style={{ marginTop: 2 }}>↳</span>}
      <span>{children}</span>
      {arrow === 'right' && <span style={{ marginTop: 2 }}>↲</span>}
    </div>
  );
}

// Tag (handwritten variant label, e.g. "V1 — Sidebar")
function VariantTag({ label, sub }) {
  return (
    <div className="variant-tag">
      <div className="variant-tag__label">{label}</div>
      {sub ? <div className="variant-tag__sub">{sub}</div> : null}
    </div>
  );
}

// Artboard — one wireframe with header label and frame
function Artboard({ label, sub, children, w = 460, h = 600 }) {
  return (
    <div className="artboard">
      <VariantTag label={label} sub={sub} />
      <div className="artboard__frame" style={{ width: w, height: h }}>
        {children}
      </div>
    </div>
  );
}

// Horizontal nav bar (top app nav)
function TopBar({ tight, dense, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      gap: 10,
      padding: dense ? '8px 14px' : '10px 16px',
      borderBottom: '1px solid var(--hairline)',
      background: 'var(--canvas)',
    }}>{children}</div>
  );
}

// Sidebar shell
function SideBar({ w = 140, children, style }) {
  return (
    <div style={{
      width: w,
      borderRight: '1px solid var(--hairline)',
      padding: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      background: 'var(--canvas)',
      ...(style || {}),
    }}>{children}</div>
  );
}

// Make available globally
Object.assign(window, { WBox, WImage, FakeText, FakeHeading, WBtn, WChip, WIcon, Anno, VariantTag, Artboard, TopBar, SideBar });
