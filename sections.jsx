/* دشت‌زاد — page sections (compose atoms) */
const { useState: useStateS } = React;
const { PRODUCT, toFa: toFaS } = window.DASHTZAD;

/* ---- Super (mega) menu ---- */
const SUPER_CATS = [
  { name: 'آجیل و مغزها', icon: 'nuts', sub: ['پسته', 'بادام', 'گردو', 'فندق', 'بادام‌زمینی', 'تخمه'] },
  { name: 'خشکبار', icon: 'dried', sub: ['انجیر خشک', 'توت خشک', 'کشمش', 'خرما', 'آلو خشک', 'نخودچی'] },
  { name: 'میوه خشک', icon: 'driedfruit', sub: ['برگه گلابی', 'برگه زردآلو', 'برگه هلو', 'چیپس میوه', 'موز خشک'] },
  { name: 'قهوه', icon: 'coffee', sub: ['دانه قهوه', 'قهوه آسیاب‌شده', 'اسپرسو', 'کپسول قهوه'] },
  { name: 'چای و دمنوش', icon: 'tea', sub: ['چای سیاه', 'چای سبز', 'دمنوش گیاهی', 'چای ترش'] },
  { name: 'کره، ارده و روغن', icon: 'oil', sub: ['کره بادام‌زمینی', 'ارده', 'روغن زیتون', 'عسل طبیعی'] },
  { name: 'مزه و تنقلات', icon: 'snack', sub: ['چیپس میوه', 'کرانچ', 'تنقلات سالم'] },
  { name: 'شیرینی و شکلات', icon: 'sweets', sub: ['شکلات تلخ', 'گز', 'سوهان', 'باقلوا'] },
  { name: 'مهمانی، پذیرایی و مناسبتی', icon: 'party', sub: ['بستهٔ پذیرایی', 'سینی آجیل', 'جعبهٔ مناسبتی'] },
  { name: 'آشپزی و شیرینی‌پزی', icon: 'cooking', sub: ['زعفران', 'گلاب', 'پودر پسته', 'ادویه'] },
  { name: 'هدایا و سوغاتی', icon: 'gift', sub: ['هدایا', 'سوغاتی', 'هدایا و سوغاتی اقتصادی', 'هدایا و سوغاتی لوکس'] },
  { name: 'وسایل و لوازم کاربردی', icon: 'tools', sub: ['ظرف نگهدارنده', 'سینی سرو', 'آسیاب دستی'] },
  { name: 'کارت هدیه', icon: 'giftcard', sub: ['کارت هدیه ۵۰۰ هزار تومانی', 'کارت هدیه ۱ میلیونی', 'کارت هدیه دلخواه'] },
  { name: 'بسته‌های آماده', icon: 'bundle', sub: ['بستهٔ صبحانه', 'بستهٔ آجیل شب', 'بستهٔ سالم'] },
];

function SuperMenu() {
  const [open, setOpen] = useStateS(false);
  const [active, setActive] = useStateS(0);
  const cat = SUPER_CATS[active];
  return (
    <div className="megawrap" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="hdr-menu__cat" aria-expanded={open}>
        <Icon name="bars" size={18} /> دسته‌بندی محصولات
        <Icon name="chevronD" size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
      </button>
      <div className="mega" data-open={open}>
        <div className="mega__list">
          {SUPER_CATS.map((c, i) =>
          <button key={c.name} className="mega__cat" data-active={i === active} onMouseEnter={() => setActive(i)}>
            <Icon name={c.icon} size={17} /><span style={{ flex: 1 }}>{c.name}</span><Icon name="chevron" size={12} />
          </button>
          )}
        </div>
        <div className="mega__panel">
          <div className="mega__head">دسته‌بندی‌های {cat.name}</div>
          <div className="mega__sub">
            {cat.sub.map((s) => <a key={s} href="#"><Icon name="chevron" size={11} style={{ color: 'var(--green)' }} /> {s}</a>)}
            <a href="#" style={{ color: 'var(--green)', fontWeight: 700 }}>مشاهدهٔ همهٔ {cat.name}</a>
          </div>
          <div className="mega__promo ph">
            <span className="ph__label">بنر دستهٔ {cat.name}</span>
          </div>
        </div>
      </div>
    </div>);

}

/* ---- Header ---- */
function Header({ cartCount, onCart }) {
  return (
    <header className="hdr">
      {/* promo bar (merged dark strip) */}
      <div className="hdr-promo">
        <div className="hdr-promo__inner">
          <span className="hdr-promo__note">
            <Icon name="truck" size={15} style={{ color: 'var(--gold)' }} />
            ارسال <b>رایگان</b> برای سفارش‌های بالای ۷۰۰٬۰۰۰ تومان
          </span>
          <span className="hdr-promo__note" style={{ gap: '1.4rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
              <Icon name="phone" size={14} style={{ color: 'var(--gold)' }} /> پشتیبانی ۹ تا ۲۱
            </span>
            <span style={{ opacity: .4 }}>|</span>
            <span><b>فروش ویژهٔ بهاره</b> — تا ۲۵٪ تخفیف</span>
          </span>
        </div>
      </div>

      {/* main row: logo · search · actions */}
      <div className="hdr-main">
        <a className="brandmark" href="#">
          <span className="brandmark__seal">د</span>
          <span>
            <span className="brandmark__name">دشت‌زاد</span>
            <span className="brandmark__tag" style={{ display: 'block' }}>روایت یک نسل از ۱۳۰۵</span>
          </span>
        </a>
        <form className="hdr-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <Icon name="search" size={18} />
          <input type="search" placeholder="جستجو در محصولات دشت‌زاد…" aria-label="جستجو" />
        </form>
        <div className="hdr-actions">
          <button className="hdr-cart" onClick={onCart}>
            <Icon name="cart" size={18} /> سبد خرید
            {cartCount > 0 && <span className="hdr-cart__n num">{toFaS(cartCount)}</span>}
          </button>
          <span className="hdr-div" />
          <button className="hdr-login"><Icon name="user" size={17} /> ورود | ثبت‌نام</button>
        </div>
      </div>

      {/* category menu row */}
      <nav className="hdr-menu">
        <SuperMenu />
        <div className="hdr-menu__links">
          <a href="#"><Icon name="bolt" size={15} /> ترند‌ترین</a>
          <a href="#"><Icon name="sparkles" size={15} /> شگفت‌انگیزها</a>
          <a href="#"><Icon name="trophy" size={15} /> پرفروش‌ترین</a>
          <a href="#"><Icon name="heart" size={15} /> محبوب‌ترین</a>
          <a href="#"><Icon name="question" size={15} /> سؤالات متداول</a>
        </div>
        <a className="hdr-menu__cta" href="#"><Icon name="award" size={15} /> فروش عمده و سازمانی</a>
      </nav>
    </header>);

}

/* ---- Breadcrumb ---- */
function Crumbs() {
  return (
    <nav className="crumbs wrap">
      <a href="#">خانه</a>
      <Icon name="chevron" size={14} />
      <a href="#">خشکبار</a>
      <Icon name="chevron" size={14} />
      <span style={{ color: 'var(--ink)' }}>برگه گلابی خشک ممتاز</span>
    </nav>);

}

/* ---- Rating summary line ---- */
function RatingLine() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
      <Icon name="star" size={15} style={{ color: 'var(--star)' }} />
      <b className="num" style={{ fontSize: '1.5rem' }}>{toFaS(PRODUCT.rating).replace('.', '٫')}</b>
      <span className="faint num" style={{ fontSize: '1.3rem' }}>({toFaS(PRODUCT.reviewCount)} دیدگاه · {toFaS(PRODUCT.soldCount)}+ فروش)</span>
    </div>);

}

/* ---- Packaging samples modal ---- */
function PackagingModal({ open, onClose }) {
  const items = [
    { n: 'قوطی مقوایی', d: 'استوانه‌ای و شیک، مناسب هدیه' },
    { n: 'قوطی فلزی', d: 'درب‌دار با ماندگاری بالا' },
    { n: 'بسته‌بندی وکیوم', d: 'مانع نفوذ رطوبت و هوا' },
    { n: 'پاکت زیپ‌دار', d: 'درب‌دار و قابل استفادهٔ مجدد' },
  ];
  return (
    <div className="modal-scrim" data-open={open} onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.8rem' }}>
          <h3 style={{ fontFamily: 'var(--display)', fontSize: '2.2rem', fontWeight: 700 }}>نمونه بسته‌بندی‌ها</h3>
          <button className="icon-btn" onClick={onClose} aria-label="بستن"><Icon name="close" /></button>
        </div>
        <div className="pkgmodal-grid">
          {items.map(it => (
            <div key={it.n} className="pkgmodal-card">
              <Ph label={it.n} style={{ aspectRatio: '1 / 1', borderRadius: 'var(--r)' }} />
              <div className="pkgmodal-card__t">{it.n}</div>
              <div className="pkgmodal-card__d">{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Buy box (controlled selection via sel/setSel) ---- */
function BuyBox({ onAdd, sel, setSel, anchorRef }) {
  const [cashOpen, setCashOpen] = useStateS(false);
  const wid = sel.wid,qty = sel.qty,pkg = sel.pkg;
  const setWid = (v) => setSel((s) => ({ ...s, wid: v }));
  const setQty = (v) => setSel((s) => ({ ...s, qty: typeof v === 'function' ? v(s.qty) : v }));
  const setPkg = (v) => setSel((s) => ({ ...s, pkg: v }));
  const w = PRODUCT.weights.find((x) => x.id === wid);
  const pk = PRODUCT.packaging.find((p) => p.id === pkg);
  const unit = w.price + (pk?.extra || 0);
  const total = unit * qty;
  const oldTotal = w.old ? (w.old + (pk?.extra || 0)) * qty : null;
  const off = w.old ? Math.round((1 - w.price / w.old) * 100) : 0;
  const st = PRODUCT.stock;
  const cashRate = PRODUCT.cashDiscount || 0;
  const cashTotal = Math.round(total * (1 - cashRate / 100) / 1000) * 1000;
  const cashSave = total - cashTotal;
  const FREE_SHIP = 700000;
  const toFree = FREE_SHIP - total;
  const [pkgModal, setPkgModal] = useStateS(false);
  return (
    <div ref={anchorRef} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
        <div>
          <label className="muted" style={{ fontSize: '1.3rem', fontWeight: 600, display: 'block', marginBottom: '0.7rem' }}>وزن بسته</label>
          <WeightSelect weights={PRODUCT.weights} value={wid} onChange={setWid} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.7rem' }}>
            <label className="muted" style={{ fontSize: '1.3rem', fontWeight: 600 }}>بسته‌بندی</label>
            <button type="button" className="link-btn" onClick={() => setPkgModal(true)}>مشاهده بسته‌بندی‌ها</button>
          </div>
          <div className="pkgsel">
            {PRODUCT.packaging.map((p) => {
              const a = p.id === pkg;
              return (
                <button key={p.id} className="pkg-opt" data-active={a} onClick={() => setPkg(p.id)}>
                  <span className="pkg-opt__l">{p.label}</span>
                  <span className="pkg-opt__n">{p.note}</span>
                </button>);

            })}
          </div>
        </div>
      </div>
      {/* Stock urgency */}
      <div className="stock">
        <div className="stock__row">
          <span style={{ color: 'var(--clay)', fontWeight: 600 }}>تنها {toFaS(st.left)} عدد باقی مانده</span>
          <span className="faint">از {toFaS(st.of)} عدد</span>
        </div>
        <span className="stock__bar"><span className="stock__fill" style={{ width: st.left / st.of * 100 + '%' }} /></span>
      </div>
      <div style={{ height: 1, background: 'var(--hair)' }} />
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="muted" style={{ fontSize: 14, fontWeight: 600 }}>مبلغ قابل پرداخت</span>
          {off > 0 && <span className="discount-chip num">٪{toFaS(off)} تخفیف</span>}
        </span>
        <Price value={total} old={oldTotal} size="lg" />
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <QtyStepper qty={qty} setQty={setQty} />
        <button className="btn btn--primary btn--lg" style={{ flex: 1 }}
        onClick={() => onAdd({ wid, qty, pkg, unit })}>
          <Icon name="cart" size={20} /> افزودن به سبد خرید
        </button>
      </div>
      <button type="button" className="wishlist-link"><Icon name="heart" size={16} /> افزودن به علاقه‌مندی‌ها</button>
      <PackagingModal open={pkgModal} onClose={() => setPkgModal(false)} />
    </div>);

}

/* ---- Under-image strip (cash nudge + free shipping, controlled by sel) ---- */
function UnderImage({ sel, hideTrust, hideCash }) {
  const [cashOpen, setCashOpen] = useStateS(false);
  const w = PRODUCT.weights.find((x) => x.id === sel.wid);
  const pk = PRODUCT.packaging.find((p) => p.id === sel.pkg);
  const unit = w.price + (pk?.extra || 0);
  const total = unit * sel.qty;
  const cashRate = PRODUCT.cashDiscount || 0;
  const cashTotal = Math.round(total * (1 - cashRate / 100) / 1000) * 1000;
  const cashSave = total - cashTotal;
  const toFree = 700000 - total;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1.6rem' }}>
      {cashRate > 0 && !hideCash &&
      <button type="button" className="cash-nudge" data-open={cashOpen} onClick={() => setCashOpen((o) => !o)}>
          {!cashOpen ?
        <span className="cash-nudge__teaser">
              <span className="cash-nudge__spark">٪{toFaS(cashRate)}</span>
              تخفیف پرداخت نقدی می‌خوای؟ بزن روی من
            </span> :

        <span className="cash-nudge__open">
              <span>با پرداخت نقدی (درگاه دشت‌زاد)</span>
              <span className="cash-nudge__price num">{toFaS(cashTotal)} <TomanMark /></span>
              <span className="cash-nudge__save num">{toFaS(cashSave)} <TomanMark /> سود</span>
            </span>
        }
        </button>
      }
      <div className="freeship" data-done={toFree <= 0}>
        <Icon name="truck" size={18} />
        {toFree <= 0 ?
        <span>این سفارش <b>ارسال رایگان</b> دارد</span> :
        <span>تا <b className="num">{toFaS(toFree)}</b> <TomanMark /> دیگر تا ارسال رایگان</span>}
      </div>
      {!hideTrust &&
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '1.2rem', borderTop: '1px solid var(--hair)', fontSize: '1.3rem', color: 'var(--ink-soft)' }}>
        <span style={{ display: 'inline-flex', gap: '0.6rem', alignItems: 'center' }}><Icon name="truck" size={16} style={{ color: 'var(--green)' }} /> ارسال سریع</span>
        <span style={{ display: 'inline-flex', gap: '0.6rem', alignItems: 'center' }}><Icon name="shield" size={16} style={{ color: 'var(--green)' }} /> ضمانت کیفیت</span>
        <span style={{ display: 'inline-flex', gap: '0.6rem', alignItems: 'center' }}><Icon name="return" size={16} style={{ color: 'var(--green)' }} /> بازگشت ۷ روزه</span>
      </div>
      }
    </div>);

}

/* ---- Sticky add-to-cart bar (shows when buy box scrolls away) ---- */
function StickyBar({ show, sel, onAdd, onScrollTop }) {
  const w = PRODUCT.weights.find((x) => x.id === sel.wid);
  const pk = PRODUCT.packaging.find((p) => p.id === sel.pkg);
  const unit = w.price + (pk?.extra || 0);
  const total = unit * sel.qty;
  return (
    <div className="stickybar" data-show={show}>
      <div style={{ flex: '0 0 auto' }}>
        <Ph label="گلابی" src={PRODUCT.gallery[0].src} style={{ width: 46, height: 46, borderRadius: 10 }} />
      </div>
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.4 }}>
        <div style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{PRODUCT.name}</div>
        <div className="faint" style={{ fontSize: 12.5 }}>{w.label} · تعداد {toFaS(sel.qty)}</div>
      </div>
      <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: 14 }}>
        <Price value={total} size="sm" />
        <button className="btn btn--primary" onClick={() => onAdd({ wid: sel.wid, qty: sel.qty, pkg: sel.pkg, unit })}>
          <Icon name="cart" size={18} /> افزودن
        </button>
      </div>
    </div>);

}

/* ---- Payment & trust band (Iranian e-commerce signals) ---- */
function PaymentTrust() {
  const channels = [
    { n: 'اسنپ‌فود', src: 'uploads/download.png' },
    { n: 'اسنپ‌شاپ', src: 'uploads/2fd2a2803143-e0f6075c.png' },
    { n: 'اسنپ‌پی', src: 'uploads/logo-3.webp' },
    { n: 'تپسی‌شاپ', src: 'uploads/tapsishop-logo.png' },
    { n: 'دیجی‌کالا', src: 'uploads/digikala.png' },
    { n: 'باسلام', src: 'uploads/Basalam-Logo-1030x1030.png' },
  ];
  return (
    <section className="wrap saleschan">
      <span className="saleschan__lead">دشت‌زاد را از طریق کانال‌های فروش زیر هم پیدا می‌کنید:</span>
      <div className="saleschan__row">
        {channels.map((c) =>
        <div key={c.n} className="saleschan__item">
          <img src={c.src} alt={c.n} className="saleschan__img" />
          <span className="saleschan__name">{c.n}</span>
        </div>
        )}
      </div>
    </section>);

}

/* ---- Badges row ---- */
function BadgeRow() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
      {PRODUCT.badges.map((b) => <Badge key={b.id} icon={b.icon}>{b.label}</Badge>)}
    </div>);

}

/* ---- Highlights grid ---- */
function Highlights() {
  return (
    <div className="hl-grid">
      {PRODUCT.highlights.map((h, i) =>
      <div key={i} className="hl-card">
          <span className="hl-card__ic"><Icon name={h.icon} size={26} stroke={1.8} /></span>
          <h4 className="hl-card__t">{h.title}</h4>
          <p className="hl-card__p">{h.text}</p>
        </div>
      )}
    </div>);

}

/* ---- Story ---- */
function Story({ withImage = true }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: withImage ? '1.1fr 0.9fr' : '1fr', gap: 'clamp(24px,4vw,56px)', alignItems: 'center' }}>
      <div>
        <span className="sec__kicker">داستان محصول</span>
        <h2 className="sec__title" style={{ marginBottom: 20 }}>از باغِ خانوادگی تا سفرهٔ شما</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {PRODUCT.story.map((p, i) =>
          <p key={i} className={i === 0 ? '' : 'muted'} style={{ fontSize: i === 0 ? 18 : 16, lineHeight: 2, textWrap: 'pretty' }}>{p}</p>
          )}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, alignItems: 'center' }}>
          <span className="brandmark__seal" style={{ width: 52, height: 52, fontSize: 26 }}>د</span>
          <div>
            <div className="display" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>روایت یک نسل از ۱۳۰۵</div>
            <div className="faint" style={{ fontSize: 13.5 }}>خانوادهٔ دشت‌زاد — باغ‌های دماوند</div>
          </div>
        </div>
      </div>
      {withImage &&
      <Ph label="عکس باغ گلابی / پرتره کشاورز خانواده" style={{ borderRadius: 'var(--r-lg)', aspectRatio: '4 / 5' }} />
      }
    </div>);

}

/* ---- Nutrition table ---- */
function Nutrition({ variant = 'table', bare }) {
  const n = PRODUCT.nutrition;
  if (variant === 'cards') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px,1fr))', gap: 14 }}>
        {n.rows.map((r, i) =>
        <div key={i} className="card" style={{ padding: '18px 20px', textAlign: 'center' }}>
            <div className="num" style={{ fontFamily: 'var(--display)', fontSize: 26, fontWeight: 700, color: 'var(--green)' }}>{r.value.split(' ')[0]}</div>
            <div className="faint" style={{ fontSize: 12 }}>{r.value.split(' ').slice(1).join(' ')}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>{r.label}</div>
          </div>
        )}
      </div>);

  }
  const macros = ['کربوهیدرات', 'فیبر غذایی', 'پروتئین'].map((l) => n.rows.find((r) => r.label === l)).filter(Boolean);
  const detail = n.rows.filter((r) => r.label !== 'انرژی');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      {/* energy hero + macro chips */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', flexWrap: 'wrap', background: 'var(--green-soft)', borderRadius: 'var(--r-lg)', padding: '1.8rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', flex: '0 0 auto' }}>
          <span style={{ width: '5.6rem', height: '5.6rem', borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center', color: 'var(--green-deep)', boxShadow: 'var(--shadow-sm)' }}><Icon name="sun" size={26} /></span>
          <div>
            <div className="display num" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1, color: 'var(--green-deep)' }}>{toFaS(262)}</div>
            <div className="faint" style={{ fontSize: '1.3rem' }}>کیلوکالری در هر ۱۰۰ گرم</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.9rem', marginInlineStart: 'auto', flexWrap: 'wrap' }}>
          {macros.map((m, i) =>
          <div key={i} style={{ background: '#fff', borderRadius: 'var(--r)', padding: '0.9rem 1.3rem', textAlign: 'center', minWidth: '7rem' }}>
              <div className="num" style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--green-deep)' }}>{m.value.split(' ')[0]}</div>
              <div className="faint" style={{ fontSize: '1.15rem' }}>{m.label.replace(' غذایی', '')}</div>
            </div>
          )}
        </div>
      </div>
      {/* detailed rows with bars */}
      <div>
        {detail.map((r, i) =>
        <div key={i} style={{ padding: '1.1rem 0.2rem', borderTop: i ? '1px solid var(--hair)' : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: r.pct != null ? 7 : 0 }}>
              <span style={{ fontWeight: 600, fontSize: '1.45rem' }}>{r.label}</span>
              <span className="num" style={{ fontWeight: 700, fontSize: '1.45rem' }}>{r.value}</span>
            </div>
            {r.pct != null &&
          <span style={{ display: 'block', height: 6, borderRadius: 999, background: 'var(--paper-2)', overflow: 'hidden' }}>
                <span style={{ display: 'block', height: '100%', width: Math.min(100, r.pct) + '%', background: 'linear-gradient(90deg, var(--gold), var(--honey))' }} />
              </span>
          }
          </div>
        )}
      </div>
      <p className="faint" style={{ fontSize: '1.25rem', padding: '1.2rem 1.4rem', background: 'var(--paper-2)', borderRadius: 'var(--r)' }}>{n.note}</p>
    </div>);

}

/* ---- Specs ---- */
function Specs({ bare }) {
  const icons = ['leaf', 'farm', 'sun', 'shield', 'check', 'heart'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: '1rem' }}>
      {PRODUCT.specs.map((s, i) =>
      <div key={i} style={{ display: 'flex', gap: '1.1rem', alignItems: 'flex-start', background: 'var(--surface-warm)', borderRadius: 'var(--r)', padding: '1.3rem 1.4rem' }}>
          <span style={{ width: '3.6rem', height: '3.6rem', borderRadius: 'var(--r-sm)', background: '#fff', color: 'var(--green-deep)', display: 'grid', placeItems: 'center', flex: '0 0 auto', boxShadow: 'var(--shadow-sm)' }}><Icon name={icons[i % icons.length]} size={16} /></span>
          <div style={{ minWidth: 0 }}>
            <div className="faint" style={{ fontSize: '1.2rem' }}>{s[0]}</div>
            <div style={{ fontWeight: 700, fontSize: '1.45rem', marginTop: 2, textWrap: 'pretty' }}>{s[1]}</div>
          </div>
        </div>
      )}
    </div>);

}

/* ---- Single review card (holds its own "helpful" state) ---- */
function ReviewCard({ r }) {
  const [helped, setHelped] = useStateS(false);
  const count = (r.helpful || 0) + (helped ? 1 : 0);
  return (
    <div className="card" style={{ padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <span style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 16, fontFamily: 'var(--display)' }}>
          {r.name.charAt(0)}
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 600 }}>{r.name}</span>
            {r.verified && <span className="badge" style={{ padding: '3px 9px', fontSize: 11 }}><Icon name="check" size={12} /> خرید تأییدشده</span>}
          </div>
          <div className="faint" style={{ fontSize: 12.5 }}>{r.city} · {r.date}</div>
        </div>
        <Stars value={r.rating} size={15} />
      </div>
      <p className="muted" style={{ fontSize: 15, lineHeight: 1.9, textWrap: 'pretty' }}>{r.text}</p>
      <div className="review-foot">
        {r.recommend &&
        <span className="review-rec"><Icon name="check" size={14} /> این محصول را توصیه می‌کنم</span>
        }
        <button type="button" className="review-helpful" data-on={helped} onClick={() => setHelped((h) => !h)}>
          <Icon name="thumb" size={15} /> مفید بود {count > 0 && <span className="num">({toFaS(count)})</span>}
        </button>
      </div>
    </div>);

}

/* ---- Star picker (form input) ---- */
function StarPicker({ value, onChange }) {
  const [hover, setHover] = useStateS(0);
  const v = hover || value;
  return (
    <span style={{ display: 'inline-flex', gap: 6, fontSize: 26, color: 'var(--star)', cursor: 'pointer' }}>
      {[1, 2, 3, 4, 5].map((i) =>
      <i key={i} className={v >= i ? 'fa-solid fa-star' : 'fa-regular fa-star'}
        style={{ opacity: v >= i ? 1 : .45 }}
        onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)} onClick={() => onChange(i)} />
      )}
    </span>);

}

/* ---- Review submit form ---- */
function ReviewForm({ onSubmit, onCancel }) {
  const [name, setName] = useStateS('');
  const [phone, setPhone] = useStateS('');
  const [rating, setRating] = useStateS(5);
  const [text, setText] = useStateS('');
  const inputStyle = { width: '100%', fontFamily: 'inherit', fontSize: '1.45rem', color: 'var(--ink)', background: 'var(--surface)', border: '1.5px solid var(--hair-strong)', borderRadius: 'var(--r)', padding: '1.2rem 1.4rem', outline: 'none' };
  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !text.trim()) return;
    onSubmit({ name: name.trim(), city: 'دیدگاه شما', rating, date: 'همین حالا', verified: false, recommend: rating >= 4, helpful: 0, text: text.trim() });
  }
  return (
    <form onSubmit={submit} className="card" style={{ padding: '2.2rem', display: 'flex', flexDirection: 'column', gap: '1.4rem', marginTop: 14, borderColor: 'var(--green)' }}>
      <h4 style={{ fontSize: '1.8rem', fontWeight: 700 }}>ثبت دیدگاه شما</h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
        <span className="muted" style={{ fontSize: '1.4rem', fontWeight: 600 }}>امتیاز شما:</span>
        <StarPicker value={rating} onChange={setRating} />
      </div>
      <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
        <input style={{ ...inputStyle, flex: 1, minWidth: '14rem' }} placeholder="نام شما" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={{ ...inputStyle, flex: 1, minWidth: '14rem', direction: 'ltr', textAlign: 'right' }} type="tel" placeholder="شماره تماس" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <textarea style={{ ...inputStyle, minHeight: '9rem', resize: 'vertical', lineHeight: 1.8 }} placeholder="تجربه‌تان از این محصول را بنویسید…" value={text} onChange={(e) => setText(e.target.value)} />
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button type="submit" className="btn btn--primary"><Icon name="check" size={18} /> ثبت دیدگاه</button>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>انصراف</button>
      </div>
    </form>);

}

/* ---- Reviews ---- */
function Reviews() {
  const [expanded, setExpanded] = useStateS(false);
  const [formOpen, setFormOpen] = useStateS(false);
  const [thanks, setThanks] = useStateS(false);
  const [extra, setExtra] = useStateS([]);
  const all = [...extra, ...PRODUCT.reviews];
  const total = PRODUCT.ratingBreakdown.reduce((a, b) => a + b.count, 0);
  const recPct = Math.round(PRODUCT.ratingBreakdown.filter((b) => b.stars >= 4).reduce((a, b) => a + b.count, 0) / total * 100);
  const visible = expanded ? all : all.slice(0, 1);
  return (
    <div>
      {/* summary header */}
      <div className="card rev-head">
        <div className="rev-head__score">
          <div className="display num" style={{ fontSize: '4.8rem', fontWeight: 700, lineHeight: 1, color: 'var(--green-deep)' }}>{toFaS(PRODUCT.rating).replace('.', '٫')}</div>
          <Stars value={PRODUCT.rating} size={18} />
          <div className="faint" style={{ fontSize: '1.3rem', marginTop: 4 }}>از {toFaS(PRODUCT.reviewCount)} دیدگاه</div>
        </div>
        <div className="rev-head__rec">
          <Icon name="check" size={20} />
          <div><b className="num" style={{ fontSize: '2rem' }}>٪{toFaS(recPct)}</b><div className="faint" style={{ fontSize: '1.25rem' }}>پیشنهاد خریداران</div></div>
        </div>
        <div className="rev-head__bars">
          {PRODUCT.ratingBreakdown.map((b) =>
          <div key={b.stars} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.25rem' }}>
              <span className="num" style={{ width: 10 }}>{toFaS(b.stars)}</span>
              <Icon name="star" size={11} style={{ color: 'var(--star)' }} />
              <span style={{ flex: 1, height: 7, borderRadius: 999, background: 'var(--paper-2)', overflow: 'hidden' }}>
                <span style={{ display: 'block', height: '100%', width: b.count / total * 100 + '%', background: 'linear-gradient(90deg, var(--gold), var(--honey))' }} />
              </span>
              <span className="num faint" style={{ width: 22, textAlign: 'start' }}>{toFaS(b.count)}</span>
            </div>
          )}
        </div>
      </div>

      {/* list */}
      {thanks &&
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 16, background: 'var(--green-soft)', color: 'var(--green-deep)', borderRadius: 'var(--r)', padding: '1.4rem 1.8rem', fontSize: '1.45rem', fontWeight: 600 }}>
        <Icon name="check" size={18} /> با تشکر از نظر شما! دیدگاه‌تان ثبت شد و پس از بررسی منتشر می‌شود.
      </div>
      }

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        {visible.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>

      {/* actions */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 14 }}>
        {all.length > 1 &&
        <button className="btn btn--ghost" style={{ flex: 1, minWidth: '16rem' }} onClick={() => setExpanded((e) => !e)}>
            {expanded ? 'نمایش کمتر' : 'نمایش ' + toFaS(all.length - 1) + ' دیدگاه دیگر'}
            <Icon name="chevronD" size={18} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
          </button>
        }
        <button className="btn btn--primary" style={{ flex: 1, minWidth: '16rem' }} data-active={formOpen} onClick={() => setFormOpen((o) => !o)}>
          <Icon name="plus" size={18} /> ثبت دیدگاه
        </button>
      </div>

      {formOpen &&
      <ReviewForm onCancel={() => setFormOpen(false)}
        onSubmit={(rev) => {setExtra((x) => [rev, ...x]);setFormOpen(false);setExpanded(true);setThanks(true);clearTimeout(window.__dzRThanks);window.__dzRThanks = setTimeout(() => setThanks(false), 6000);}} />
      }
    </div>);

}

/* ---- Single Q&A card ---- */
function QACard({ q }) {
  const [voted, setVoted] = useStateS(false);
  const votes = (q.votes || 0) + (voted ? 1 : 0);
  const answered = !!(q.a && q.a.trim());
  const isExpert = q.role !== 'user';
  return (
    <div className="card" style={{ padding: 22 }}>
      {/* question */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <span style={{ width: 38, height: 38, borderRadius: 'var(--r-sm)', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'grid', placeItems: 'center', flex: '0 0 auto', fontWeight: 800, fontSize: 18 }}>؟</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontWeight: 700, fontSize: '1.55rem', lineHeight: 1.7, textWrap: 'pretty' }}>{q.q}</p>
          <div className="faint" style={{ fontSize: '1.25rem', marginTop: 4 }}>{q.user} · {q.date}</div>
        </div>
      </div>
      {/* answer */}
      {answered ? (
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 14, marginInlineStart: '1.1rem', paddingInlineStart: '1.6rem', borderInlineStart: '2px solid ' + (isExpert ? 'var(--green-soft)' : 'var(--hair-strong)') }}>
          <span style={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: '0 0 auto', fontWeight: 700, fontSize: 15, fontFamily: 'var(--display)', background: isExpert ? 'var(--green-soft)' : 'var(--clay-soft)', color: isExpert ? 'var(--green-deep)' : 'var(--clay)' }}>
            {isExpert ? <Icon name="check" size={15} /> : q.by.charAt(0)}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <b style={{ color: isExpert ? 'var(--green-deep)' : 'var(--ink)', fontSize: '1.4rem' }}>{q.by}</b>
              {isExpert
                ? <span className="badge" style={{ padding: '3px 9px', fontSize: 11 }}><Icon name="check" size={12} /> پاسخ رسمی</span>
                : <span className="badge badge--clay" style={{ padding: '3px 9px', fontSize: 11 }}><Icon name="user" size={11} /> خریدار</span>}
            </div>
            <p className="muted" style={{ fontSize: '1.45rem', lineHeight: 1.9, marginTop: 6, textWrap: 'pretty' }}>{q.a}</p>
          </div>
        </div>
      ) : (
        <div className="faint" style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, marginInlineStart: '1.1rem', paddingInlineStart: '1.6rem', borderInlineStart: '2px solid var(--hair)', fontSize: '1.35rem' }}>
          <Icon name="phone" size={14} /> پرسش شما ثبت شد؛ کارشناسان دشت‌زاد به‌زودی پاسخ می‌دهند.
        </div>
      )}
      {/* foot */}
      {answered &&
      <div className="review-foot">
        {isExpert
          ? <span className="review-rec"><Icon name="check" size={14} /> پاسخ تأییدشده</span>
          : <span className="review-rec" style={{ color: 'var(--clay)' }}><Icon name="user" size={13} /> پاسخ یک خریدار</span>}
        <button type="button" className="review-helpful" data-on={voted} onClick={() => setVoted((v) => !v)}>
          <Icon name="thumb" size={15} /> این پاسخ مفید بود {votes > 0 && <span className="num">({toFaS(votes)})</span>}
        </button>
      </div>
      }
    </div>);

}

/* ---- Ask-a-question form ---- */
function QuestionForm({ onSubmit, onCancel }) {
  const [name, setName] = useStateS('');
  const [phone, setPhone] = useStateS('');
  const [text, setText] = useStateS('');
  const inputStyle = { width: '100%', fontFamily: 'inherit', fontSize: '1.45rem', color: 'var(--ink)', background: 'var(--surface)', border: '1.5px solid var(--hair-strong)', borderRadius: 'var(--r)', padding: '1.2rem 1.4rem', outline: 'none' };
  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !text.trim()) return;
    onSubmit({ user: name.trim(), phone: phone.trim(), date: 'همین حالا', q: text.trim(), a: '', by: '', votes: 0 });
  }
  return (
    <form onSubmit={submit} className="card" style={{ padding: '2.2rem', display: 'flex', flexDirection: 'column', gap: '1.4rem', marginTop: 14, borderColor: 'var(--green)' }}>
      <h4 style={{ fontSize: '1.8rem', fontWeight: 700 }}>پرسش خود را بپرسید</h4>
      <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
        <input style={{ ...inputStyle, flex: 1, minWidth: '14rem' }} placeholder="نام شما" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={{ ...inputStyle, flex: 1, minWidth: '14rem', direction: 'ltr', textAlign: 'right' }} type="tel" inputMode="numeric" placeholder="شماره تماس (برای اطلاع پاسخ)" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <textarea style={{ ...inputStyle, minHeight: '9rem', resize: 'vertical', lineHeight: 1.8 }} placeholder="سؤال‌تان دربارهٔ این محصول را بنویسید…" value={text} onChange={(e) => setText(e.target.value)} />
      <p className="faint" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.25rem' }}>
        <Icon name="phone" size={13} /> به‌محض ثبت پاسخ، از طریق پیامک به شماره‌ی شما اطلاع می‌دهیم.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button type="submit" className="btn btn--primary"><Icon name="check" size={18} /> ثبت پرسش</button>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>انصراف</button>
      </div>
    </form>);

}

/* ---- Questions (product Q&A) ---- */
function Questions() {
  const [formOpen, setFormOpen] = useStateS(false);
  const [expanded, setExpanded] = useStateS(false);
  const [thanks, setThanks] = useStateS(false);
  const [extra, setExtra] = useStateS([]);
  const all = [...extra, ...PRODUCT.questions];
  const visible = expanded ? all : all.slice(0, 2);
  return (
    <div>
      {/* header bar */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.6rem', flexWrap: 'wrap', padding: '1.8rem 2.2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <span style={{ width: '4.8rem', height: '4.8rem', borderRadius: 'var(--r)', background: 'var(--green-soft)', color: 'var(--green-deep)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name="question" size={24} /></span>
          <div>
            <b style={{ fontSize: '1.9rem', fontWeight: 700 }}>پرسش و پاسخ</b>
            <div className="faint" style={{ fontSize: '1.35rem', marginTop: 2 }}><span className="num">{toFaS(all.length)}</span> پرسش دربارهٔ این محصول</div>
          </div>
        </div>
        <button className="btn btn--primary" data-active={formOpen} onClick={() => setFormOpen((o) => !o)}>
          <Icon name="plus" size={18} /> پرسش خود را بپرسید
        </button>
      </div>

      {thanks &&
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 16, background: 'var(--green-soft)', color: 'var(--green-deep)', borderRadius: 'var(--r)', padding: '1.4rem 1.8rem', fontSize: '1.45rem', fontWeight: 600 }}>
        <Icon name="check" size={18} /> با تشکر! پرسش شما ثبت شد؛ به‌محض پاسخ، از طریق پیامک به شماره‌ی شما اطلاع می‌دهیم.
      </div>
      }

      {formOpen &&
      <QuestionForm onCancel={() => setFormOpen(false)}
        onSubmit={(qq) => { setExtra((x) => [qq, ...x]); setFormOpen(false); setThanks(true); clearTimeout(window.__dzQThanks); window.__dzQThanks = setTimeout(() => setThanks(false), 6000); }} />
      }

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        {visible.map((it, i) => <QACard key={i} q={it} />)}
      </div>

      {all.length > 2 &&
      <button className="btn btn--ghost" style={{ width: '100%', marginTop: 14 }} onClick={() => setExpanded((e) => !e)}>
        {expanded ? 'نمایش کمتر' : 'نمایش ' + toFaS(all.length - 2) + ' پرسش دیگر'}
        <Icon name="chevronD" size={18} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
      </button>
      }
    </div>);

}

/* ---- Related products ---- */
function Related({ onAdd }) {
  return (
    <div className="rel-scroll" style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 10, scrollSnapType: 'x mandatory' }}>
      {PRODUCT.related.slice(0, 6).map((p) =>
      <div key={p.id} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', width: '22rem', flex: '0 0 22rem', scrollSnapAlign: 'start' }}>
          <div style={{ position: 'relative' }}>
            <Ph label={p.label} style={{ aspectRatio: '1 / 1' }} />
            {p.tag && <span style={{ position: 'absolute', top: 12, insetInlineStart: 12 }}><Badge variant={p.tag === 'پرفروش' ? 'clay' : 'gold'}>{p.tag}</Badge></span>}
          </div>
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            <h4 style={{ fontSize: 16 }}>{p.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Stars value={p.rating} size={14} />
              <span className="faint num" style={{ fontSize: 12.5 }}>{toFaS(p.rating).replace('.', '٫')}</span>
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 6 }}>
              <Price value={p.price} size="sm" />
              <button className="icon-btn" style={{ background: 'var(--green-soft)', color: 'var(--green-deep)' }}
            aria-label="افزودن" onClick={() => onAdd && onAdd({ related: p })}><Icon name="plus" size={20} /></button>
            </div>
          </div>
        </div>
      )}
    </div>);

}

/* ---- FAQ ---- */
function FAQ() {
  return <div style={{ maxWidth: 760, margin: '0 auto' }}><Accordion items={PRODUCT.faq} /></div>;
}

/* ---- Trust strip ---- */
function TrustStrip() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 16 }}>
      {PRODUCT.trust.map((t, i) =>
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--hair)', color: 'var(--green)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name={t.icon} size={24} stroke={1.8} />
          </span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{t.title}</div>
            <div className="faint" style={{ fontSize: 13 }}>{t.text}</div>
          </div>
        </div>
      )}
    </div>);

}

/* ---- Footer ---- */
function Footer() {
  const cats = ['خشکبار', 'آجیل و مغزها', 'برنج ایرانی', 'حبوبات', 'چای و دمنوش', 'عسل و فرآورده‌ها'];
  const help = ['پیگیری سفارش', 'شرایط و قوانین', 'رویهٔ ارسال', 'سؤالات متداول', 'بازگشت کالا'];
  const about = ['داستان ما', 'باغ‌های دماوند', 'مجلهٔ دشت‌زاد', 'فرصت‌های شغلی', 'تماس با ما'];
  const feats = [
  { icon: 'truck', t: 'ارسال سریع', s: 'در کمترین زمان ممکن' },
  { icon: 'return', t: 'ضمانت بازگشت کالا', s: 'حداکثر ۷ روز کاری' },
  { icon: 'award', t: 'اصالت کالا', s: 'مستقیم از باغ خانوادگی' }];

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <div className="brandmark" style={{ marginBottom: '1.6rem' }}>
              <span className="brandmark__seal">د</span>
              <span className="brandmark__name">دشت‌زاد</span>
            </div>
            <p className="muted" style={{ fontSize: '1.4rem', lineHeight: 1.9, maxWidth: '32rem' }}>
              روایت یک نسل از ۱۳۰۵؛ خشکبار، برنج و محصولات کشاورزی اصیل ایرانی، مستقیم از باغ خانوادگی تا سفرهٔ شما.
            </p>
            <div className="faint" style={{ fontSize: '1.4rem', marginTop: '1.4rem' }}>تلفن پشتیبانی: <b className="num" style={{ color: 'var(--ink)' }}>۰۲۱-۹۱۳۰۰۵۷۶</b></div>
            <div className="ftr-social">
              <a href="#" aria-label="اینستاگرام"><Icon name="instagram" size={18} /></a>
              <a href="#" aria-label="تلگرام"><Icon name="telegram" size={18} /></a>
              <a href="#" aria-label="واتساپ"><Icon name="whatsapp" size={18} /></a>
            </div>
          </div>
          <div><h4 className="ftr-h">دسته‌بندی‌ها</h4><ul className="ftr-links">{cats.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul></div>
          <div><h4 className="ftr-h">خدمات مشتریان</h4><ul className="ftr-links">{help.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul></div>
          <div><h4 className="ftr-h">دربارهٔ دشت‌زاد</h4><ul className="ftr-links">{about.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul></div>
        </div>

        <div className="ftr-band">
          <div className="ftr-badges">
            <span className="ftr-badge"><img src="uploads/Frame-2330-1-1.png" alt="نماد اعتماد الکترونیکی" /></span>
            <span className="ftr-badge"><img src="uploads/3-1-1.png" alt="ساماندهی" /></span>
          </div>
          <div className="ftr-feats">
            {feats.map((f, i) =>
            <div key={i} className="ftr-feat">
                <Icon name={f.icon} size={26} />
                <div><div className="ftr-feat__t">{f.t}</div><div className="ftr-feat__s">{f.s}</div></div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="ftr-darkbar">
        <div className="ftr-darkbar__inner">
          <span>© ۱۴۰۵ دشت‌زاد — تمام حقوق محفوظ است.</span>
          <span>ساخته‌شده با ریشه در زمین ایران</span>
        </div>
      </div>
    </footer>);

}

/* ---- Cart drawer ---- */
function CartDrawer({ open, onClose, items, onQty, onRemove }) {
  const total = items.reduce((s, it) => s + it.unit * it.qty, 0);
  const freeShip = 700000;
  return (
    <React.Fragment>
      <div className="drawer-scrim" data-open={open} onClick={onClose} />
      <aside className="drawer" data-open={open} aria-hidden={!open}>
        <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--hair)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontFamily: 'var(--display)', fontSize: 24, fontWeight: 700 }}>سبد خرید</h3>
          <button className="icon-btn" onClick={onClose} aria-label="بستن"><Icon name="close" /></button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
          {items.length === 0 ?
          <div className="center" style={{ padding: '60px 20px', color: 'var(--ink-faint)' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'var(--paper-2)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
                <Icon name="cart" size={30} />
              </div>
              سبد خرید شما خالی است.
            </div> :

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {items.map((it, i) =>
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Ph label={it.name.split(' ')[1] || 'محصول'} style={{ width: 64, height: 64, borderRadius: 12, flex: '0 0 auto' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{it.name}</div>
                    <div className="faint" style={{ fontSize: 12.5 }}>{it.variant}</div>
                    <div className="num" style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>{toFaS(it.unit * it.qty)} <TomanMark /></div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--hair-strong)', borderRadius: 10 }}>
                      <button style={{ width: 30, height: 30, display: 'grid', placeItems: 'center' }} onClick={() => onQty(i, it.qty + 1)}><Icon name="plus" size={14} /></button>
                      <span className="num" style={{ minWidth: 22, textAlign: 'center', fontSize: 13, fontWeight: 600 }}>{toFaS(it.qty)}</span>
                      <button style={{ width: 30, height: 30, display: 'grid', placeItems: 'center' }} onClick={() => it.qty > 1 ? onQty(i, it.qty - 1) : onRemove(i)}><Icon name="minus" size={14} /></button>
                    </div>
                    <button className="faint" style={{ fontSize: 12 }} onClick={() => onRemove(i)}>حذف</button>
                  </div>
                </div>
            )}
            </div>
          }
        </div>
        {items.length > 0 &&
        <div style={{ borderTop: '1px solid var(--hair)', padding: 20, background: 'var(--surface)' }}>
            {total < freeShip ?
          <p className="faint" style={{ fontSize: 12.5, marginBottom: 12 }}>
                {toFaS(freeShip - total)} تومان دیگر تا ارسال رایگان
                <span style={{ display: 'block', height: 6, borderRadius: 999, background: 'var(--paper-2)', marginTop: 6, overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: Math.min(100, total / freeShip * 100) + '%', background: 'var(--green)' }} />
                </span>
              </p> :

          <p style={{ fontSize: 12.5, marginBottom: 12, color: 'var(--green)', fontWeight: 600 }}>🎉 ارسال این سفارش رایگان است</p>
          }
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <span className="muted" style={{ fontWeight: 600 }}>جمع کل</span>
              <Price value={total} size="md" />
            </div>
            <button className="btn btn--primary btn--block btn--lg">ادامه و پرداخت</button>
          </div>
        }
      </aside>
    </React.Fragment>);

}

Object.assign(window, { Header, Crumbs, RatingLine, BuyBox, PackagingModal, UnderImage, StickyBar, PaymentTrust, BadgeRow, Highlights, Story, Nutrition, Specs, Reviews, Questions, Related, FAQ, TrustStrip, Footer, CartDrawer });