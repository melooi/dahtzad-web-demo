/* دشت‌زاد — shared components & interactive atoms */
const { useState, useEffect, useRef } = React;
const { toFa } = window.DASHTZAD;

/* ----------------------------------------------------------------
   Icons (simple functional line icons)
---------------------------------------------------------------- */
const PATHS = {
  star: 'M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3 1.1-6.47-4.7-4.58 6.5-.95z',
  cart: 'M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6',
  heart: 'M12 20s-7-4.6-9.2-9C1.4 8 2.8 4.8 6 4.8c2 0 3.2 1.3 4 2.5.8-1.2 2-2.5 4-2.5 3.2 0 4.6 3.2 3.2 6.2C19 15.4 12 20 12 20z',
  leaf: 'M4 20c0-9 7-15 16-15 0 9-6 15-15 15-1 0-1 0-1 0zm2-2c5-4 8-7 9-11',
  shield: 'M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6z M9 12l2 2 4-4',
  truck: 'M3 6h11v9H3zM14 9h4l3 3v3h-7zM7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  return: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  chevron: 'M9 6l6 6-6 6',
  chevronD: 'M6 9l6 6 6-6',
  check: 'M5 12l4.5 4.5L19 7',
  thumb: 'M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM7 11l4-7a2 2 0 0 1 2 2v3h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7',
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6 6L4.5 4.5M19.5 4.5L18 6M6 18l-1.5 1.5M19.5 19.5L18 18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  farm: 'M3 21V10l9-6 9 6v11M9 21v-6h6v6',
  pack: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
  sugar: 'M5 9h14v10H5zM5 9l2-4h10l2 4M9 13h6',
  halal: 'M7 8a5 5 0 1 0 0 8M14 8v8M14 8l4 8M18 8v8',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6',
  award: 'M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5',
  scissors: 'M6 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 9.5L20 18M8 14.5L20 6',
};

/* Map internal names → Font Awesome 6 (free) classes */
const FA = {
  star: 'fa-solid fa-star',
  cart: 'fa-solid fa-cart-shopping',
  heart: 'fa-regular fa-heart',
  leaf: 'fa-solid fa-leaf',
  shield: 'fa-solid fa-shield-halved',
  truck: 'fa-solid fa-truck',
  return: 'fa-solid fa-rotate-left',
  phone: 'fa-solid fa-phone',
  plus: 'fa-solid fa-plus',
  minus: 'fa-solid fa-minus',
  close: 'fa-solid fa-xmark',
  chevron: 'fa-solid fa-angle-left',
  chevronD: 'fa-solid fa-angle-down',
  check: 'fa-solid fa-check',
  thumb: 'fa-regular fa-thumbs-up',
  sun: 'fa-solid fa-sun',
  farm: 'fa-solid fa-seedling',
  pack: 'fa-solid fa-box',
  sugar: 'fa-solid fa-cube',
  halal: 'fa-solid fa-certificate',
  search: 'fa-solid fa-magnifying-glass',
  user: 'fa-regular fa-user',
  award: 'fa-solid fa-medal',
  scissors: 'fa-solid fa-scissors',
  bars: 'fa-solid fa-bars',
  bolt: 'fa-solid fa-bolt',
  sparkles: 'fa-solid fa-wand-magic-sparkles',
  trophy: 'fa-solid fa-trophy',
  question: 'fa-regular fa-circle-question',
  share: 'fa-solid fa-share-nodes',
  nuts: 'fa-solid fa-bowl-food',
  dried: 'fa-solid fa-wheat-awn',
  driedfruit: 'fa-solid fa-apple-whole',
  coffee: 'fa-solid fa-mug-hot',
  tea: 'fa-solid fa-mug-saucer',
  oil: 'fa-solid fa-jar',
  snack: 'fa-solid fa-cookie-bite',
  sweets: 'fa-solid fa-candy-cane',
  party: 'fa-solid fa-champagne-glasses',
  cooking: 'fa-solid fa-kitchen-set',
  gift: 'fa-solid fa-gift',
  tools: 'fa-solid fa-screwdriver-wrench',
  giftcard: 'fa-solid fa-money-check-dollar',
  bundle: 'fa-solid fa-boxes-stacked',
  instagram: 'fa-brands fa-instagram',
  telegram: 'fa-brands fa-telegram',
  whatsapp: 'fa-brands fa-whatsapp',
  xtwitter: 'fa-brands fa-x-twitter',
  linkedin: 'fa-brands fa-linkedin-in',
  copy: 'fa-regular fa-copy',
  heartSolid: 'fa-solid fa-heart',
};

function Icon({ name, size = 20, fill = false, stroke = 2, style }) {
  const cls = FA[name] || 'fa-solid fa-circle';
  return (
    <i className={cls} aria-hidden="true"
      style={{ fontSize: size, lineHeight: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }} />
  );
}

/* ----------------------------------------------------------------
   Stars
---------------------------------------------------------------- */
function Stars({ value = 5, size = 18 }) {
  const v = Math.round(value);
  return (
    <span className="stars" style={{ fontSize: size }}>
      {[0, 1, 2, 3, 4].map(i => (
        <i key={i} aria-hidden="true"
          className={i < v ? 'fa-solid fa-star' : 'fa-regular fa-star'}
          style={{ opacity: i < v ? 1 : 0.4 }} />
      ))}
    </span>
  );
}

/* ----------------------------------------------------------------
   Badge
---------------------------------------------------------------- */
function Badge({ icon, children, variant }) {
  const cls = 'badge' + (variant ? ' badge--' + variant : '');
  return <span className={cls}>{icon && <Icon name={icon} size={15} />}{children}</span>;
}

/* ----------------------------------------------------------------
   Image placeholder
---------------------------------------------------------------- */
function Ph({ label, style, className = '', src }) {
  return (
    <div className={'ph ' + className} style={style}>
      {src
        ? <img src={src} alt={label || ''}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        : <span className="ph__label">{label}</span>}
    </div>
  );
}

/* ----------------------------------------------------------------
   Toman currency mark (SVG via mask so it inherits text color)
---------------------------------------------------------------- */
function TomanMark({ style }) {
  return <span className="toman-mark" role="img" aria-label="تومان" style={style}></span>;
}

/* ----------------------------------------------------------------
   Price
---------------------------------------------------------------- */
function Price({ value, old, size = 'md' }) {
  const sizes = { sm: 18, md: 26, lg: 34 };
  const hasOld = old && old > value;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
      {hasOld && (
        <span className="num" style={{ color: 'var(--strike)', textDecoration: 'line-through', fontSize: sizes[size] * 0.5, fontWeight: 500 }}>
          {toFa(old)}
        </span>
      )}
      <span className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: sizes[size], fontWeight: 700, color: 'var(--price)', lineHeight: 1.1 }}>
        {toFa(value)}<TomanMark />
      </span>
    </span>
  );
}

/* ----------------------------------------------------------------
   Quantity stepper
---------------------------------------------------------------- */
function QtyStepper({ qty, setQty, size = 'md' }) {
  const h = size === 'lg' ? 52 : 44;
  const btn = {
    width: h, height: h, display: 'grid', placeItems: 'center', color: 'var(--ink)',
    transition: 'background .15s',
  };
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid var(--hair-strong)', borderRadius: 'var(--r)', overflow: 'hidden', background: 'var(--surface)' }}>
      <button style={btn} onClick={() => setQty(Math.min(99, qty + 1))} aria-label="افزایش"
        onMouseDown={e => e.preventDefault()}><Icon name="plus" size={18} /></button>
      <span className="num" style={{ minWidth: 44, textAlign: 'center', fontWeight: 700, fontSize: 17 }}>{toFa(qty)}</span>
      <button style={btn} onClick={() => setQty(Math.max(1, qty - 1))} aria-label="کاهش"
        onMouseDown={e => e.preventDefault()}><Icon name="minus" size={18} /></button>
    </div>
  );
}

/* ----------------------------------------------------------------
   Weight selector
---------------------------------------------------------------- */
function WeightSelect({ weights, value, onChange }) {
  return (
    <div className="wsel">
      {weights.map(w => {
        const active = w.id === value;
        const off = w.old ? Math.round((1 - w.price / w.old) * 100) : 0;
        return (
          <button key={w.id} className="wsel__opt" data-active={active} onClick={() => onChange(w.id)}>
            {w.popular && <span className="wsel__pop">پرفروش</span>}
            {off > 0 && <span className="wsel__off num">٪{toFa(off)}</span>}
            <span className="wsel__label">{w.label}</span>
            <span className="wsel__now num">{toFa(w.price)} <TomanMark /></span>
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------
   Gallery (clickable thumbnails + active main, layout variants)
---------------------------------------------------------------- */
function Gallery({ images, layout = 'side', aspect = '1 / 1' }) {
  const [active, setActive] = useState(0);
  const thumbs = (
    <div className={layout === 'bottom' ? '' : 'dz-gallery-thumbs'}
      style={layout === 'bottom' ? { display: 'flex', gap: 10, marginTop: 12 } : undefined}>
      {images.map((g, i) => (
        <button key={g.id} onClick={() => setActive(i)}
          style={{ width: layout === 'bottom' ? 78 : 72, height: layout === 'bottom' ? 78 : 72, flex: '0 0 auto',
            borderRadius: 12, overflow: 'hidden', border: `2px solid ${i === active ? 'var(--green)' : 'transparent'}`,
            boxShadow: i === active ? 'none' : 'inset 0 0 0 1px var(--hair)', transition: 'border .15s' }}>
          <Ph label={'۰' + toFa(i + 1)} src={g.src} style={{ width: '100%', height: '100%' }} />
        </button>
      ))}
    </div>
  );
  const main = (
    <div style={{ position: 'relative', flex: 1, borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      <Ph label={images[active].label} src={images[active].src} style={{ width: '100%', aspectRatio: aspect }} />
      <div style={{ position: 'absolute', top: 14, insetInlineStart: 14, display: 'flex', gap: 8 }}>
        <Badge variant="clay" icon="award">ممتاز</Badge>
      </div>
      <div style={{ position: 'absolute', bottom: 12, insetInlineEnd: 14, fontFamily: 'ui-monospace, monospace',
        fontSize: 10.5, color: 'var(--ink-faint)', background: 'oklch(0.99 .006 86 / .8)', padding: '3px 8px', borderRadius: 6 }}>
        {toFa(active + 1)} / {toFa(images.length)}
      </div>
    </div>
  );
  if (layout === 'bottom') return <div>{main}{thumbs}</div>;
  return <div className="dz-gallery-side">{thumbs}{main}</div>;
}

/* ----------------------------------------------------------------
   Accordion (FAQ)
---------------------------------------------------------------- */
function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="card" style={{ overflow: 'hidden', borderColor: isOpen ? 'var(--hair-strong)' : 'var(--hair)' }}>
            <button onClick={() => setOpen(isOpen ? -1 : i)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 12, padding: '18px 22px', textAlign: 'start', fontWeight: 600, fontSize: 16 }}>
              <span>{it.q}</span>
              <span style={{ color: 'var(--green)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flex: '0 0 auto' }}>
                <Icon name="chevronD" size={20} />
              </span>
            </button>
            <div style={{ maxHeight: isOpen ? 220 : 0, transition: 'max-height .3s ease', overflow: 'hidden' }}>
              <p className="muted" style={{ padding: '0 22px 20px', fontSize: 15, lineHeight: 1.85 }}>{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------
   Toast
---------------------------------------------------------------- */
function Toast({ msg, show }) {
  return (
    <div className="toast" data-show={show}>
      <Icon name="check" size={18} />{msg}
    </div>
  );
}

Object.assign(window, { Icon, Stars, Badge, Ph, Price, QtyStepper, WeightSelect, Gallery, Accordion, Toast, TomanMark });
