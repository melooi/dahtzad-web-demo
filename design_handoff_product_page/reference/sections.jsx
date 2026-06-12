/* دشت‌زاد — page sections (compose atoms) */
const { useState: useStateS } = React;
const { PRODUCT, toFa: toFaS } = window.DASHTZAD;

/* ---- Header ---- */
function Header({ cartCount, onCart }) {
  return (
    <header className="hdr">
      <div className="hdr__inner">
        <a className="brandmark" href="#">
          <span className="brandmark__seal">د</span>
          <span>
            <span className="brandmark__name">دشت‌زاد</span>
            <span className="brandmark__tag" style={{ display: 'block' }}>روایت یک نسل از ۱۳۰۵</span>
          </span>
        </a>
        <nav className="hdr__nav">
          <a href="#">برنج ایرانی</a>
          <a href="#">خشکبار</a>
          <a href="#">آجیل و مغزها</a>
          <a href="#">حبوبات</a>
          <a href="#">چای و دمنوش</a>
        </nav>
        <div className="hdr__tools">
          <button className="icon-btn" aria-label="جستجو"><Icon name="search" /></button>
          <button className="icon-btn" aria-label="حساب کاربری"><Icon name="user" /></button>
          <button className="icon-btn" aria-label="سبد خرید" onClick={onCart}>
            <Icon name="cart" />
            {cartCount > 0 && <span className="cart-count num">{toFaS(cartCount)}</span>}
          </button>
        </div>
      </div>
    </header>
  );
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
    </nav>
  );
}

/* ---- Rating summary line ---- */
function RatingLine() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <Stars value={PRODUCT.rating} size={18} />
      <span className="num" style={{ fontWeight: 700 }}>{toFaS(PRODUCT.rating).replace('.', '٫')}</span>
      <span className="faint" style={{ fontSize: 14 }}>({toFaS(PRODUCT.reviewCount)} دیدگاه)</span>
      <span className="faint" style={{ fontSize: 14 }}>·</span>
      <span className="faint num" style={{ fontSize: 14 }}>{toFaS(PRODUCT.soldCount)}+ فروش</span>
    </div>
  );
}

/* ---- Buy box (controlled selection via sel/setSel) ---- */
function BuyBox({ onAdd, sel, setSel, anchorRef }) {
  const [cashOpen, setCashOpen] = useStateS(false);
  const wid = sel.wid, qty = sel.qty, pkg = sel.pkg;
  const setWid = v => setSel(s => ({ ...s, wid: v }));
  const setQty = v => setSel(s => ({ ...s, qty: typeof v === 'function' ? v(s.qty) : v }));
  const setPkg = v => setSel(s => ({ ...s, pkg: v }));
  const w = PRODUCT.weights.find(x => x.id === wid);
  const pk = PRODUCT.packaging.find(p => p.id === pkg);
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
  return (
    <div ref={anchorRef} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <label className="muted" style={{ fontSize: 13.5, fontWeight: 600, display: 'block', marginBottom: 9 }}>وزن بسته</label>
        <WeightSelect weights={PRODUCT.weights} value={wid} onChange={setWid} />
      </div>
      <div>
        <label className="muted" style={{ fontSize: 13.5, fontWeight: 600, display: 'block', marginBottom: 9 }}>نوع بسته‌بندی</label>
        <div style={{ display: 'flex', gap: 10 }}>
          {PRODUCT.packaging.map(p => {
            const a = p.id === pkg;
            return (
              <button key={p.id} onClick={() => setPkg(p.id)}
                style={{ flex: 1, textAlign: 'start', padding: '11px 14px', borderRadius: 'var(--r)',
                  border: `1.5px solid ${a ? 'var(--green)' : 'var(--hair-strong)'}`,
                  background: a ? 'var(--green-soft)' : 'var(--surface)', transition: 'all .15s' }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{p.label}</div>
                <div className="faint" style={{ fontSize: 12, marginTop: 2 }}>{p.note}</div>
              </button>
            );
          })}
        </div>
      </div>
      {/* Stock urgency */}
      <div className="stock">
        <div className="stock__row">
          <span style={{ color: 'var(--clay)', fontWeight: 600 }}>تنها {toFaS(st.left)} عدد باقی مانده</span>
          <span className="faint">از {toFaS(st.of)} عدد</span>
        </div>
        <span className="stock__bar"><span className="stock__fill" style={{ width: (st.left / st.of * 100) + '%' }} /></span>
      </div>
      <div style={{ height: 1, background: 'var(--hair)' }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span className="muted" style={{ fontSize: 14, fontWeight: 600 }}>تعداد</span>
        <QtyStepper qty={qty} setQty={setQty} />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="muted" style={{ fontSize: 14, fontWeight: 600 }}>مبلغ قابل پرداخت</span>
          {off > 0 && <span className="discount-chip num">٪{toFaS(off)} تخفیف</span>}
        </span>
        <Price value={total} old={oldTotal} size="lg" />
      </div>
      {/* Cash-payment discount nudge */}
      {cashRate > 0 && (
        <button type="button" className="cash-nudge" data-open={cashOpen} onClick={() => setCashOpen(o => !o)}>
          {!cashOpen ? (
            <span className="cash-nudge__teaser">
              <span className="cash-nudge__spark">٪{toFaS(cashRate)}</span>
              تخفیف پرداخت نقدی می‌خوای؟ بزن روی من
            </span>
          ) : (
            <span className="cash-nudge__open">
              <span>با پرداخت نقدی (درگاه دشت‌زاد)</span>
              <span className="cash-nudge__price num">{toFaS(cashTotal)} تومان</span>
              <span className="cash-nudge__save num">{toFaS(cashSave)} تومان سود</span>
            </span>
          )}
        </button>
      )}
      {/* Free-shipping progress */}
      <div className="freeship" data-done={toFree <= 0}>
        <Icon name="truck" size={18} />
        {toFree <= 0
          ? <span>این سفارش <b>ارسال رایگان</b> دارد</span>
          : <span>تا <b className="num">{toFaS(toFree)}</b> تومان دیگر تا ارسال رایگان</span>}
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn--primary btn--lg" style={{ flex: 1 }}
          onClick={() => onAdd({ wid, qty, pkg, unit })}>
          <Icon name="cart" size={20} /> افزودن به سبد خرید
        </button>
        <button className="btn btn--ghost btn--lg" aria-label="علاقه‌مندی" style={{ flex: '0 0 auto', width: 56, padding: 0 }}>
          <Icon name="heart" size={20} />
        </button>
      </div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--ink-soft)' }}>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Icon name="truck" size={16} style={{ color: 'var(--green)' }} /> ارسال سریع</span>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Icon name="shield" size={16} style={{ color: 'var(--green)' }} /> ضمانت اصالت</span>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Icon name="return" size={16} style={{ color: 'var(--green)' }} /> بازگشت ۷ روزه</span>
      </div>
    </div>
  );
}

/* ---- Sticky add-to-cart bar (shows when buy box scrolls away) ---- */
function StickyBar({ show, sel, onAdd, onScrollTop }) {
  const w = PRODUCT.weights.find(x => x.id === sel.wid);
  const pk = PRODUCT.packaging.find(p => p.id === sel.pkg);
  const unit = w.price + (pk?.extra || 0);
  const total = unit * sel.qty;
  return (
    <div className="stickybar" data-show={show}>
      <div style={{ flex: '0 0 auto' }}>
        <Ph label="گلابی" style={{ width: 46, height: 46, borderRadius: 10 }} />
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
    </div>
  );
}

/* ---- Payment & trust band (Iranian e-commerce signals) ---- */
function PaymentTrust() {
  const items = [
    { label: 'نماد اعتماد الکترونیکی', sub: 'eNamad' },
    { label: 'درگاه پرداخت امن', sub: 'زرین‌پال' },
    { label: 'پرداخت در محل', sub: 'تهران و کرج' },
    { label: 'ضمانت بازگشت کالا', sub: 'تا ۷ روز' },
  ];
  return (
    <section className="wrap" style={{ padding: '10px 0 40px' }}>
      <div className="paytrust">
        {items.map((it, i) => (
          <div key={i} className="paytrust__item">
            <Ph label={it.sub} style={{ width: 54, height: 54, borderRadius: 10, flex: '0 0 auto' }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{it.label}</div>
              <div className="faint" style={{ fontSize: 12.5 }}>{it.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---- Badges row ---- */
function BadgeRow() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
      {PRODUCT.badges.map(b => <Badge key={b.id} icon={b.icon}>{b.label}</Badge>)}
    </div>
  );
}

/* ---- Highlights grid ---- */
function Highlights() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      {PRODUCT.highlights.map((h, i) => (
        <div key={i} className="card" style={{ padding: 22 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--green-soft)', color: 'var(--green-deep)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
            <Icon name={h.icon} size={24} stroke={1.8} />
          </div>
          <h4 style={{ fontSize: 16.5, marginBottom: 6 }}>{h.title}</h4>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.8 }}>{h.text}</p>
        </div>
      ))}
    </div>
  );
}

/* ---- Story ---- */
function Story({ withImage = true }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: withImage ? '1.1fr 0.9fr' : '1fr', gap: 'clamp(24px,4vw,56px)', alignItems: 'center' }}>
      <div>
        <span className="sec__kicker">داستان محصول</span>
        <h2 className="sec__title" style={{ marginBottom: 20 }}>از باغِ خانوادگی تا سفرهٔ شما</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {PRODUCT.story.map((p, i) => (
            <p key={i} className={i === 0 ? '' : 'muted'} style={{ fontSize: i === 0 ? 18 : 16, lineHeight: 2, textWrap: 'pretty' }}>{p}</p>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24, alignItems: 'center' }}>
          <span className="brandmark__seal" style={{ width: 52, height: 52, fontSize: 26 }}>د</span>
          <div>
            <div className="display" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>روایت یک نسل از ۱۳۰۵</div>
            <div className="faint" style={{ fontSize: 13.5 }}>خانوادهٔ دشت‌زاد — باغ‌های دماوند</div>
          </div>
        </div>
      </div>
      {withImage && (
        <Ph label="عکس باغ گلابی / پرتره کشاورز خانواده" style={{ borderRadius: 'var(--r-lg)', aspectRatio: '4 / 5' }} />
      )}
    </div>
  );
}

/* ---- Nutrition table ---- */
function Nutrition({ variant = 'table' }) {
  const n = PRODUCT.nutrition;
  if (variant === 'cards') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px,1fr))', gap: 14 }}>
        {n.rows.map((r, i) => (
          <div key={i} className="card" style={{ padding: '18px 20px', textAlign: 'center' }}>
            <div className="num" style={{ fontFamily: 'var(--display)', fontSize: 26, fontWeight: 700, color: 'var(--green)' }}>{r.value.split(' ')[0]}</div>
            <div className="faint" style={{ fontSize: 12 }}>{r.value.split(' ').slice(1).join(' ')}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>{r.label}</div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="card" style={{ overflow: 'hidden', maxWidth: 560 }}>
      <div style={{ padding: '16px 22px', background: 'var(--green)', color: 'var(--paper)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontWeight: 700, fontSize: 17 }}>ارزش غذایی</span>
        <span style={{ fontSize: 13.5, opacity: .85 }}>{n.serving}</span>
      </div>
      <div>
        {n.rows.map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 22px', borderTop: i ? '1px solid var(--hair)' : 'none' }}>
            <span style={{ fontWeight: 500 }}>{r.label}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span className="num" style={{ fontWeight: 600 }}>{r.value}</span>
              {r.pct != null && (
                <span style={{ width: 60, height: 6, borderRadius: 999, background: 'var(--paper-2)', overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: Math.min(100, r.pct) + '%', background: 'var(--gold)' }} />
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      <p className="faint" style={{ fontSize: 12.5, padding: '12px 22px', background: 'var(--paper-2)' }}>{n.note}</p>
    </div>
  );
}

/* ---- Specs ---- */
function Specs() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '0 40px' }}>
      {PRODUCT.specs.map((s, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '13px 0', borderBottom: '1px solid var(--hair)' }}>
          <span className="muted">{s[0]}</span>
          <span style={{ fontWeight: 600 }}>{s[1]}</span>
        </div>
      ))}
    </div>
  );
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
        {r.recommend && (
          <span className="review-rec"><Icon name="check" size={14} /> این محصول را توصیه می‌کنم</span>
        )}
        <button type="button" className="review-helpful" data-on={helped} onClick={() => setHelped(h => !h)}>
          <Icon name="thumb" size={15} /> مفید بود {count > 0 && <span className="num">({toFaS(count)})</span>}
        </button>
      </div>
    </div>
  );
}

/* ---- Reviews ---- */
function Reviews() {
  const total = PRODUCT.ratingBreakdown.reduce((a, b) => a + b.count, 0);
  return (
    <div className="dz-reviews">
      <div className="card dz-review-sum" style={{ padding: 26 }}>
        <div className="center">
          <div className="display num" style={{ fontSize: 56, fontWeight: 700, lineHeight: 1 }}>{toFaS(PRODUCT.rating).replace('.', '٫')}</div>
          <div style={{ margin: '8px 0' }}><Stars value={PRODUCT.rating} size={20} /></div>
          <div className="faint" style={{ fontSize: 13.5 }}>از {toFaS(PRODUCT.reviewCount)} دیدگاه ثبت‌شده</div>
        </div>
        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PRODUCT.ratingBreakdown.map(b => (
            <div key={b.stars} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span className="num" style={{ width: 12 }}>{toFaS(b.stars)}</span>
              <Icon name="star" size={13} fill style={{ color: 'var(--star)' }} />
              <span style={{ flex: 1, height: 7, borderRadius: 999, background: 'var(--paper-2)', overflow: 'hidden' }}>
                <span style={{ display: 'block', height: '100%', width: (b.count / total * 100) + '%', background: 'var(--gold)' }} />
              </span>
              <span className="num faint" style={{ width: 24, textAlign: 'start' }}>{toFaS(b.count)}</span>
            </div>
          ))}
        </div>
        <button className="btn btn--ghost btn--block" style={{ marginTop: 22 }}>ثبت دیدگاه شما</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {PRODUCT.reviews.map((r, i) => <ReviewCard key={i} r={r} />)}
      </div>
    </div>
  );
}

/* ---- Related products ---- */
function Related({ onAdd }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: 18 }}>
      {PRODUCT.related.map(p => (
        <div key={p.id} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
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
      ))}
    </div>
  );
}

/* ---- FAQ ---- */
function FAQ() {
  return <div style={{ maxWidth: 760, margin: '0 auto' }}><Accordion items={PRODUCT.faq} /></div>;
}

/* ---- Trust strip ---- */
function TrustStrip() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 16 }}>
      {PRODUCT.trust.map((t, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--hair)', color: 'var(--green)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name={t.icon} size={24} stroke={1.8} />
          </span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{t.title}</div>
            <div className="faint" style={{ fontSize: 13 }}>{t.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- Footer ---- */
function Footer() {
  const cols = [
    { h: 'دسته‌بندی‌ها', items: ['برنج ایرانی', 'خشکبار', 'آجیل و مغزها', 'حبوبات', 'چای و دمنوش', 'ادویه'] },
    { h: 'دشت‌زاد', items: ['داستان ما', 'باغ‌های دماوند', 'تضمین کیفیت', 'وبلاگ', 'فرصت‌های شغلی'] },
    { h: 'خدمات مشتری', items: ['پیگیری سفارش', 'شرایط ارسال', 'بازگشت کالا', 'سؤالات متداول', 'تماس با ما'] },
  ];
  return (
    <footer style={{ background: 'var(--ink)', color: 'oklch(0.85 0.02 80)', marginTop: 40 }}>
      <div className="wrap" style={{ padding: '54px 0 28px' }}>
        <div className="dz-footer">
          <div>
            <div className="brandmark" style={{ marginBottom: 16 }}>
              <span className="brandmark__seal">د</span>
              <span className="brandmark__name" style={{ color: 'var(--paper)' }}>دشت‌زاد</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 320, opacity: .85 }}>
              روایت یک نسل از ۱۳۰۵؛ خشکبار، برنج و محصولات کشاورزی اصیل ایرانی، مستقیم از باغ خانوادگی تا سفرهٔ شما.
            </p>
          </div>
          {cols.map((c, i) => (
            <div key={i}>
              <h4 style={{ color: 'var(--paper)', fontSize: 15.5, marginBottom: 16 }}>{c.h}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14 }}>
                {c.items.map(it => <li key={it}><a href="#" style={{ opacity: .82 }}>{it}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, paddingTop: 22, borderTop: '1px solid oklch(0.4 0.02 60)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13, opacity: .7 }}>
          <span>© ۱۴۰۵ دشت‌زاد — تمام حقوق محفوظ است.</span>
          <span>ساخته‌شده با ریشه در زمین ایران</span>
        </div>
      </div>
    </footer>
  );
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
          {items.length === 0 ? (
            <div className="center" style={{ padding: '60px 20px', color: 'var(--ink-faint)' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'var(--paper-2)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
                <Icon name="cart" size={30} />
              </div>
              سبد خرید شما خالی است.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {items.map((it, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Ph label={it.name.split(' ')[1] || 'محصول'} style={{ width: 64, height: 64, borderRadius: 12, flex: '0 0 auto' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{it.name}</div>
                    <div className="faint" style={{ fontSize: 12.5 }}>{it.variant}</div>
                    <div className="num" style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>{toFaS(it.unit * it.qty)} <span className="toman">تومان</span></div>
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
              ))}
            </div>
          )}
        </div>
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--hair)', padding: 20, background: 'var(--surface)' }}>
            {total < freeShip ? (
              <p className="faint" style={{ fontSize: 12.5, marginBottom: 12 }}>
                {toFaS(freeShip - total)} تومان دیگر تا ارسال رایگان
                <span style={{ display: 'block', height: 6, borderRadius: 999, background: 'var(--paper-2)', marginTop: 6, overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '100%', width: Math.min(100, total / freeShip * 100) + '%', background: 'var(--green)' }} />
                </span>
              </p>
            ) : (
              <p style={{ fontSize: 12.5, marginBottom: 12, color: 'var(--green)', fontWeight: 600 }}>🎉 ارسال این سفارش رایگان است</p>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <span className="muted" style={{ fontWeight: 600 }}>جمع کل</span>
              <Price value={total} size="md" />
            </div>
            <button className="btn btn--primary btn--block btn--lg">ادامه و پرداخت</button>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

Object.assign(window, { Header, Crumbs, RatingLine, BuyBox, StickyBar, PaymentTrust, BadgeRow, Highlights, Story, Nutrition, Specs, Reviews, Related, FAQ, TrustStrip, Footer, CartDrawer });
