/* دشت‌زاد — الگوی دوم: کارت محصول فشرده (به سبک اسکرین‌شات زی‌هوم، با هویت دشت‌زاد) */
const { useState: useStateCp, useEffect: useEffectCp } = React;
const { PRODUCT: PCp, toFa: toFaCp } = window.DASHTZAD;

/* صفحهٔ فعلی در کدام حالت است: عادی / ناموجود / فروش ویژه */
const cpMode = window.DZ_MODE || 'normal';
/* عدد دو رقمیِ فارسی با صفرِ ابتدایی */
const cpPad2 = (n) => String(n).padStart(2, '0').replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

/* ---- شمارش معکوس فروش ویژه (ماندگار در localStorage، خودبازنشان) ---- */
function SaleCountdown() {
  const KEY = 'dz_sale_end';
  const WINDOW_MS = 6 * 3600 * 1000;
  const [end, setEnd] = useStateCp(() => {
    let e = parseInt(localStorage.getItem(KEY) || '0', 10);
    if (!e || e < Date.now()) { e = Date.now() + WINDOW_MS; try { localStorage.setItem(KEY, String(e)); } catch (_) {} }
    return e;
  });
  const [now, setNow] = useStateCp(Date.now());
  useEffectCp(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  useEffectCp(() => {
    if (now >= end) { const ne = Date.now() + WINDOW_MS; try { localStorage.setItem(KEY, String(ne)); } catch (_) {} setEnd(ne); }
  }, [now, end]);

  const diff = Math.max(0, end - now);
  const hh = Math.floor(diff / 3600000);
  const mm = Math.floor((diff % 3600000) / 60000);
  const ss = Math.floor((diff % 60000) / 1000);
  const digit = {
    display: 'grid', placeItems: 'center', minWidth: '4.8rem', padding: '0.7rem 0.6rem', borderRadius: '0.9rem',
    background: 'rgba(255,255,255,0.2)', fontWeight: 800, fontSize: '2.2rem',
    lineHeight: 1, fontVariantNumeric: 'tabular-nums', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.22)',
  };
  const Box = ({ v, l }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
      <div style={digit}>{v}</div>
      <span style={{ fontSize: '1rem', opacity: 0.9, fontWeight: 600 }}>{l}</span>
    </div>
  );
  const sep = <span style={{ fontWeight: 800, fontSize: '2rem', opacity: 0.7, transform: 'translateY(-0.4rem)' }}>:</span>;
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.6rem 2.4rem', flexWrap: 'wrap',
      background: 'linear-gradient(135deg, var(--clay), var(--gold-deep))', color: '#fff',
      borderRadius: 'var(--r)', padding: '1.6rem 2.2rem', marginBottom: '1.8rem', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', minWidth: 0 }}>
        <span style={{ flex: '0 0 auto', width: '4.8rem', height: '4.8rem', borderRadius: 'var(--r-sm)',
          display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,0.2)' }}>
          <Icon name="bolt" size={22} />
        </span>
        <div style={{ minWidth: 0 }}>
          <b style={{ fontSize: '1.9rem', fontWeight: 800 }}>فروش ویژه</b>
          <p style={{ fontSize: '1.35rem', opacity: 0.92, marginTop: '0.2rem' }}>تا پایان شمارش معکوس، فرصت خرید با این قیمت را از دست ندهید.</p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', direction: 'ltr', flex: '0 0 auto' }}>
        <Box v={cpPad2(hh)} l="ساعت" />{sep}<Box v={cpPad2(mm)} l="دقیقه" />{sep}<Box v={cpPad2(ss)} l="ثانیه" />
      </div>
    </div>
  );
}

/* ---- باکس «موجود شد، خبرم کن» برای محصول ناموجود ---- */
function NotifyMe() {
  const [val, setVal] = useStateCp('');
  const [done, setDone] = useStateCp(false);
  const ok = (val.match(/[0-9۰-۹٠-٩]/g) || []).length >= 10;
  const ctrlH = '5rem';
  const inputStyle = {
    width: '100%', height: ctrlH, padding: '0 1.6rem', borderRadius: 'var(--r)', direction: 'ltr',
    textAlign: 'center', fontFamily: 'inherit', fontSize: '1.5rem', fontWeight: 600, letterSpacing: '.04em',
    border: '1.5px solid var(--hair-strong)', background: 'var(--surface)', color: 'var(--ink)', outline: 'none',
  };
  const btnSize = { height: ctrlH, padding: '0 1.6rem', fontSize: '1.5rem' };
  return (
    <div style={{ marginTop: '1.4rem', paddingTop: '1.6rem', borderTop: '1px solid var(--hair)',
      display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <label className="muted" style={{ fontSize: '1.45rem', fontWeight: 600 }}>موجود شد، خبرم کن</label>
      {done ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minHeight: ctrlH, background: 'var(--green-soft)',
          color: 'var(--green-deep)', borderRadius: 'var(--r)', padding: '1rem 1.4rem', fontSize: '1.3rem', fontWeight: 600 }}>
          <Icon name="check" size={16} /> ثبت شد ✓ به‌محض موجود شدن، با پیامک بهت خبر می‌دیم.
        </div>
      ) : (
        <React.Fragment>
          <input type="tel" inputMode="numeric" value={val} onChange={(e) => setVal(e.target.value)}
            placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰" style={inputStyle} />
          <button className="btn btn--primary btn--block" disabled={!ok} onClick={() => ok && setDone(true)}
            style={{ ...btnSize, ...(!ok ? { opacity: 0.5, cursor: 'not-allowed', boxShadow: 'none' } : {}) }}>
            <Icon name="phone" size={16} /> به من اطلاع بده
          </button>
        </React.Fragment>
      )}
      <button className="btn btn--ghost btn--block" style={btnSize} onClick={() => dzScrollTo('related-section')}>
        <Icon name="bundle" size={16} /> مشاهدهٔ محصولات مشابه
      </button>
    </div>
  );
}

/* ---- یک دکمهٔ شبکهٔ اجتماعی با هاور رنگی ---- */
function ShareSocial({ s }) {
  const [h, setH] = useStateCp(false);
  return (
    <button aria-label={s.label} title={s.label}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ width: '5.4rem', height: '5.4rem', borderRadius: '999px', display: 'grid', placeItems: 'center',
        background: h ? s.color : 'var(--surface-warm)', color: h ? '#fff' : 'var(--ink)', flex: '0 0 auto',
        border: '1px solid var(--hair)', transition: 'all .15s', transform: h ? 'translateY(-2px)' : 'none' }}>
      <Icon name={s.name} size={22} />
    </button>
  );
}

/* ---- پاپ‌آپ اشتراک‌گذاری محصول ---- */
function ShareModal({ open, onClose }) {
  const [copied, setCopied] = useStateCp(false);
  const url = 'https://dashtzad.com/product/premium-dried-pear-slices';
  const socials = [
    { name: 'instagram', label: 'اینستاگرام', color: '#E1306C' },
    { name: 'xtwitter', label: 'ایکس', color: '#0f0f0f' },
    { name: 'whatsapp', label: 'واتساپ', color: '#25D366' },
    { name: 'telegram', label: 'تلگرام', color: '#229ED9' },
    { name: 'linkedin', label: 'لینکدین', color: '#0A66C2' },
  ];
  function copy() {
    try { navigator.clipboard.writeText(url); } catch (_) {}
    setCopied(true);
    clearTimeout(window.__dzCopy);
    window.__dzCopy = setTimeout(() => setCopied(false), 1800);
  }
  return (
    <div className="modal-scrim" data-open={open} onClick={onClose}>
      <div className="modal" style={{ width: 'min(46rem, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.2rem', marginBottom: '2rem' }}>
          <h4 className="display" style={{ fontSize: '2rem', fontWeight: 700 }}>اشتراک‌گذاری محصول</h4>
          <button className="icon-btn" onClick={onClose} aria-label="بستن"><Icon name="close" size={20} /></button>
        </div>

        <div style={{ background: 'var(--surface-warm)', border: '1px solid var(--hair)', borderRadius: 'var(--r)',
          padding: '1.8rem', display: 'flex', flexDirection: 'column', gap: '1.4rem', alignItems: 'center' }}>
          <span className="latin-sub" style={{ direction: 'ltr', maxWidth: '100%', fontSize: '1.4rem', color: 'var(--ink-soft)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{url}</span>
          <button onClick={copy} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem', fontWeight: 700,
            fontSize: '1.5rem', color: copied ? 'var(--green)' : 'var(--ink)', transition: 'color .15s' }}>
            <Icon name={copied ? 'check' : 'copy'} size={17} /> {copied ? 'کپی شد' : 'کپی لینک'}
          </button>
        </div>

        <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.6rem', marginTop: '2.4rem', marginBottom: '1.6rem' }}>
          اشتراک در شبکه‌های اجتماعی:
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.4rem', flexWrap: 'wrap' }}>
          {socials.map(s => <ShareSocial key={s.name} s={s} />)}
        </div>
      </div>
    </div>
  );
}

/* ---- inline style helpers (named to avoid global collisions) ---- */
const cpRailTile = {
  position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 'var(--r)',
  overflow: 'hidden', border: '1.5px solid var(--hair)', background: 'var(--surface)',
  display: 'grid', placeItems: 'center', transition: 'border-color .15s',
};
const cpIconBtn = {
  width: '4.2rem', height: '4.2rem', borderRadius: 'var(--r-sm)', display: 'grid', placeItems: 'center',
  color: 'var(--ink-soft)', border: '1.5px solid var(--hair)', background: 'var(--surface)', transition: 'all .15s',
};
const cpActionBtn = {
  display: 'inline-flex', alignItems: 'center', gap: '0.6rem', height: '4.2rem', padding: '0 1.5rem',
  borderRadius: 'var(--r-sm)', color: 'var(--ink-soft)', border: '1.5px solid var(--hair)',
  background: 'var(--surface)', fontSize: '1.4rem', fontWeight: 600, transition: 'all .15s',
};
const cpMetaItem = { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', color: 'var(--ink-soft)', whiteSpace: 'nowrap' };
const cpFeatChip = {
  display: 'inline-flex', alignItems: 'center', gap: '0.6rem', background: 'var(--paper-2)',
  borderRadius: 'var(--r-sm)', padding: '0.75rem 1.1rem', fontSize: '1.3rem', whiteSpace: 'nowrap',
};

/* ---- پیمایش نرم به یک سکشن (rAF — مستقل از پشتیبانی مرورگر از smooth) ---- */
function dzScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const target = el.getBoundingClientRect().top + window.scrollY - 20;
  const start = window.scrollY;
  const dist = target - start;
  if (Math.abs(dist) < 2) return;
  const dur = 520;
  let t0 = null;
  function step(ts) {
    if (t0 === null) t0 = ts;
    const p = Math.min(1, (ts - t0) / dur);
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    window.scrollTo(0, start + dist * ease);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ---- آیتم متای کلیک‌پذیر که به سکشن مربوطه اسکرول می‌کند ---- */
function MetaLink({ targetId, children }) {
  const [h, setH] = useStateCp(false);
  return (
    <button type="button" onClick={() => dzScrollTo(targetId)}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...cpMetaItem, cursor: 'pointer', color: h ? 'var(--green)' : 'var(--ink-soft)', transition: 'color .15s' }}>
      {children}
    </button>
  );
}

/* ---- gallery: main image + vertical rail (matches screenshot) ---- */
function CompactGallery({ images }) {
  const [active, setActive] = useStateCp(0);
  const more = images.length - 1;
  const railThumbs = images.slice(1, 3);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '32rem', maxWidth: '42vw', flex: '0 0 auto',
      filter: cpMode === 'soldout' ? 'grayscale(1)' : undefined }}>
      {/* main image */}
      <div style={{ position: 'relative', border: '1.5px solid var(--hair)', borderRadius: 'var(--r-lg)', overflow: 'hidden', background: '#fff', padding: '2.6rem' }}>
        <Ph label={images[active].label} src={images[active].src}
          style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 'var(--r)' }} />
        {cpMode === 'sale'
          ? <div style={{ position: 'absolute', top: '1.2rem', insetInlineEnd: '1.2rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <span className="badge badge--clay" style={{ whiteSpace: 'nowrap', boxShadow: 'var(--shadow-sm)' }}><Icon name="bolt" size={13} /> فروش ویژه</span>
              <span className="badge badge--gold" style={{ whiteSpace: 'nowrap', boxShadow: 'var(--shadow-sm)' }}><Icon name="driedfruit" size={13} /> طعم شیرین</span>
            </div>
          : <div style={{ position: 'absolute', top: '1.2rem', insetInlineEnd: '1.2rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <span className="badge badge--clay" style={{ whiteSpace: 'nowrap', boxShadow: 'var(--shadow-sm)' }}><Icon name="award" size={14} /> ممتاز</span>
              <span className="badge badge--gold" style={{ whiteSpace: 'nowrap', boxShadow: 'var(--shadow-sm)' }}><Icon name="driedfruit" size={13} /> طعم شیرین</span>
            </div>}
        {cpMode === 'soldout' &&
          <div style={{ position: 'absolute', inset: '2.6rem', borderRadius: 'var(--r)', display: 'grid', placeItems: 'center',
            background: 'linear-gradient(to top, rgba(41,37,36,0.34), rgba(41,37,36,0.04))' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.9rem',
              background: 'rgba(28,25,23,0.9)', color: '#fff', fontWeight: 700, fontSize: '1.6rem',
              padding: '1.1rem 2rem', borderRadius: '999px', boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
              border: '1px solid rgba(255,255,255,0.16)', backdropFilter: 'blur(3px)' }}>
              <Icon name="pack" size={17} /> ناموجود
            </span>
          </div>}
      </div>
      {/* thumbnails row (below image) */}
      <div style={{ display: 'flex', gap: '1.2rem' }}>
        <button style={{ ...cpRailTile, flex: 1, gap: '0.4rem', flexDirection: 'column', color: 'var(--green)' }}
          onClick={() => setActive(0)} aria-label="گالری تصاویر">
          <Icon name="pack" size={22} />
          <span className="num" style={{ fontSize: '1.15rem', fontWeight: 700 }}>+{toFaCp(more)} تصویر</span>
        </button>
        {railThumbs.map((g, i) => {
          const idx = i + 1;
          const on = active === idx;
          return (
            <button key={g.id} style={{ ...cpRailTile, flex: 1, borderColor: on ? 'var(--green)' : 'var(--hair)' }}
              onClick={() => setActive(idx)} aria-label={'تصویر ' + toFaCp(idx + 1)}>
              <Ph label={'۰' + toFaCp(idx + 1)} src={g.src} style={{ width: '100%', height: '100%' }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---- compact buy box (left card) ---- */
function CompactBuy({ w, pk, qty, setQty, onAdd }) {
  const [cashOpen, setCashOpen] = useStateCp(false);
  const extra = (pk && pk.extra) || 0;
  const finalP = w.price + extra;
  const oldP = (w.old || w.price) + extra;
  const off = w.old ? Math.round((1 - w.price / w.old) * 100) : 0;
  const profit = oldP - finalP;
  const rate = PCp.cashDiscount || 0;
  const cashTotal = Math.round(finalP * (1 - rate / 100) / 1000) * 1000;
  const cashSave = finalP - cashTotal;
  const Row = ({ label, children, border }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
      paddingBlock: '0.85rem', borderTop: border ? '1px solid var(--hair)' : 'none' }}>
      <span className="faint" style={{ fontSize: '1.3rem' }}>{label}</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>{children}</span>
    </div>
  );
  const soldout = cpMode === 'soldout';
  const sale = cpMode === 'sale';
  return (
    <div className="card zc-buy" style={{ padding: '0.6rem 1.6rem 1.6rem', display: 'flex', flexDirection: 'column' }}>
      <Row label="وضعیت محصول :">
        {soldout
          ? <b style={{ fontSize: '1.35rem', color: 'var(--clay)' }}>ناموجود</b>
          : <b style={{ fontSize: '1.35rem', color: 'var(--green)' }}>موجود در انبار</b>}
      </Row>
      <Row label="زمان و هزینه ارسال :" border>
        <button className="link-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          مشاهده <Icon name="chevron" size={13} />
        </button>
      </Row>

      {soldout ? (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.1rem', borderTop: '1px solid var(--hair)',
          marginTop: '0.4rem', paddingTop: '1.2rem' }}>
          <span style={{ flex: '0 0 auto', width: '3.8rem', height: '3.8rem', borderRadius: 'var(--r-sm)',
            display: 'grid', placeItems: 'center', background: 'var(--clay-soft)', color: 'var(--clay)' }}>
            <Icon name="pack" size={18} />
          </span>
          <div>
            <b style={{ fontSize: '1.45rem', color: 'var(--ink)' }}>فعلاً تمام شد</b>
            <p className="faint" style={{ fontSize: '1.3rem', marginTop: '0.3rem' }}>این محصول پرطرفدار به‌زودی دوباره شارژ می‌شود.</p>
          </div>
        </div>
      ) : (
        <div className="stock" style={{ borderTop: '1px solid var(--hair)', marginTop: '0.4rem', paddingTop: '1.2rem' }}>
          <div className="stock__row">
            <span style={{ color: 'var(--clay)', fontWeight: 600 }}>تنها {toFaCp(PCp.stock.left)} عدد باقی مانده</span>
            <span className="faint">از {toFaCp(PCp.stock.of)} عدد</span>
          </div>
          <span className="stock__bar" style={{ overflow: 'visible' }}><span className="stock__fill zc-fuse" style={{ width: PCp.stock.left / PCp.stock.of * 100 + '%' }} /></span>
        </div>
      )}

      {!soldout &&
      <div style={{ borderTop: '1px solid var(--hair)', marginTop: '0.4rem', paddingTop: '0.6rem' }}>
        <Row label="قیمت :">
          <span className="num" style={{ fontSize: '1.4rem', color: 'var(--strike)', textDecoration: 'line-through' }}>
            {toFaCp(oldP)} <TomanMark />
          </span>
        </Row>
        <Row label="سود خرید شما :">
          <span className="discount-chip num" style={{ fontSize: '1.15rem', padding: '0.3rem 0.8rem' }}>٪{toFaCp(off)}</span>
          <span className="num" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--green)' }}>
            {toFaCp(profit)} <TomanMark />
          </span>
        </Row>
        <Row label="قیمت نهایی :" border>
          <span className="num" style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--ink)' }}>
            {toFaCp(finalP)} <TomanMark />
          </span>
        </Row>
      </div>
      }

      {soldout ? (
        <NotifyMe />
      ) : (
        <React.Fragment>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.2rem', paddingTop: '1.4rem' }}>
            <span className="muted" style={{ fontSize: '1.4rem', fontWeight: 600 }}>تعداد</span>
            <QtyStepper qty={qty} setQty={setQty} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1.4rem' }}>
            {rate > 0 &&
            <button type="button" className="cash-nudge" data-open={cashOpen} onClick={() => setCashOpen((o) => !o)}>
              {!cashOpen ?
              <span className="cash-nudge__teaser"><span className="cash-nudge__spark">٪{toFaCp(rate)}</span> تخفیف نقدی؟ بزن روی من</span> :

              <span className="cash-nudge__open"><Icon name="check" size={15} /> هورا! <b className="num">{toFaCp(cashSave)}</b> <TomanMark /> ارزون‌تر شد</span>
              }
            </button>
            }
            <button className={'btn btn--block ' + (sale ? 'btn--clay' : 'btn--primary')} onClick={() => onAdd({ wid: w.id, qty, pkg: pk ? pk.id : 'zip', unit: finalP })}>
              <Icon name={sale ? 'bolt' : 'cart'} size={18} /> {sale ? 'خرید با قیمت ویژه' : 'افزودن به سبد خرید'}
            </button>
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

/* ============================================================
   چیدمان فشرده — کارت محصول
   ============================================================ */
function LayoutCompact({ onAdd, children }) {
  const [wid, setWid] = useStateCp(() => (PCp.weights.find(w => w.popular) || PCp.weights[0]).id);
  const [pkg, setPkg] = useStateCp('zip');
  const [pkgModal, setPkgModal] = useStateCp(false);
  const [shareOpen, setShareOpen] = useStateCp(false);
  const [liked, setLiked] = useStateCp(false);
  const [qty, setQty] = useStateCp(1);
  const w = PCp.weights.find(x => x.id === wid);
  const pk = PCp.packaging.find(p => p.id === pkg);
  const feats = [
    { k: 'برند', v: PCp.brand },
    { k: 'مبدأ', v: 'باغ‌های دماوند' },
    { k: 'ماندگاری', v: '۱۲ ماه' },
    { icon: 'leaf', v: 'ارگانیک' },
    { icon: 'sugar', v: 'بدون شکر افزوده' },
    { icon: 'halal', v: 'حلال' },
  ];
  return (
    <section className="wrap" style={{ paddingTop: '2.4rem', paddingBottom: '2.4rem' }}>
      {cpMode === 'soldout' &&
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', background: 'var(--clay-soft)',
          border: '1.5px solid color-mix(in oklch, var(--clay), transparent 62%)', borderRadius: 'var(--r)',
          padding: '1.6rem 2rem', marginBottom: '1.8rem' }}>
          <span style={{ flex: '0 0 auto', width: '4.6rem', height: '4.6rem', borderRadius: 'var(--r-sm)',
            display: 'grid', placeItems: 'center', background: 'var(--clay)', color: '#fff' }}>
            <Icon name="pack" size={20} />
          </span>
          <div style={{ minWidth: 0 }}>
            <b style={{ fontSize: '1.7rem', color: 'var(--clay)' }}>متأسفیم، فعلاً تمام کردیم!</b>
            <p className="faint" style={{ fontSize: '1.4rem', marginTop: '0.3rem' }}>
              «{PCp.name}» در حال حاضر موجود نیست. شماره‌ات را ثبت کن تا به‌محض شارژ مجدد، اولین نفر باخبر شوی.
            </p>
          </div>
        </div>
      }
      {cpMode === 'sale' && <SaleCountdown />}
      <div className="zc-page">
        <div className="zc-page__main">
        {/* product info + gallery card */}
        <div className="card zc-info">
          <div className="zc-info__body">
            {/* header: title (right) + actions (left) */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1.6rem' }}>
              <div style={{ minWidth: 0 }}>
                <h3 className="display" style={{ fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.3 }}>{PCp.name}</h3>
                <div className="latin-sub" style={{ direction: 'ltr', textAlign: 'right', fontSize: '1.4rem', letterSpacing: '.03em', color: 'var(--ink-faint)', marginTop: '0.4rem' }}>{PCp.latin}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', flex: '0 0 auto' }}>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button className="zc-iconbtn" aria-label="لایک" data-on={liked} onClick={() => setLiked((l) => !l)}
                    style={liked ? { color: '#e0245e', borderColor: '#e0245e', background: 'color-mix(in oklch, #e0245e, transparent 92%)' } : undefined}>
                    <Icon name={liked ? 'heartSolid' : 'heart'} size={17} /><span className="zc-tip">{liked ? 'لایک شد' : 'لایک'}</span></button>
                  <button className="zc-iconbtn" aria-label="اشتراک‌گذاری" onClick={() => setShareOpen(true)}><Icon name="share" size={17} /><span className="zc-tip">اشتراک‌گذاری</span></button>
                </div>
              </div>
            </div>

            {/* meta row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', paddingTop: '1.6rem', marginTop: '1.6rem', borderTop: '1px solid var(--hair)' }}>
              <span style={cpMetaItem}>کد کالا : <b className="num latin-sub" style={{ color: 'var(--ink)', direction: 'ltr' }}>{PCp.sku}</b></span>
              <span style={{ width: 1, height: '1.8rem', background: 'var(--hair)' }} />
              <MetaLink targetId="reviews-section"><span className="zc-star-shine"><Icon name="star" size={14} /></span> <span className="num">{toFaCp(PCp.rating).replace('.', '٫')}</span> امتیاز</MetaLink>
              <span style={{ width: 1, height: '1.8rem', background: 'var(--hair)' }} />
              <MetaLink targetId="reviews-section"><span className="num">{toFaCp(PCp.reviewCount)}</span> دیدگاه</MetaLink>
              <span style={{ width: 1, height: '1.8rem', background: 'var(--hair)' }} />
              <MetaLink targetId="questions-section"><span className="num">{toFaCp(PCp.questions.length)}</span> پرسش</MetaLink>
            </div>

            {/* weight selector (same as classic buy box) */}
            <div style={{ paddingTop: '2rem', marginTop: '2rem', borderTop: '1px solid var(--hair)' }}>
              <label className="muted" style={{ fontSize: '1.5rem', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>وزن بسته</label>
              <WeightSelect weights={PCp.weights} value={wid} onChange={setWid} />
            </div>

            {/* packaging selector (same as classic buy box) */}
            <div style={{ paddingTop: '2rem', marginTop: '2rem', borderTop: '1px solid var(--hair)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <label className="muted" style={{ fontSize: '1.5rem', fontWeight: 600 }}>بسته‌بندی</label>
                <button type="button" className="link-btn" onClick={() => setPkgModal(true)}>مشاهده بسته‌بندی‌ها</button>
              </div>
              <div className="pkgsel">
                {PCp.packaging.map(p => (
                  <button key={p.id} className="pkg-opt" data-active={p.id === pkg} onClick={() => setPkg(p.id)}>
                    <span className="pkg-opt__l">{p.label}</span>
                    <span className="pkg-opt__n">{p.note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* main features */}
            <div style={{ paddingTop: '2rem', marginTop: '2rem', borderTop: '1px solid var(--hair)' }}>
              <h4 style={{ fontSize: '1.7rem', fontWeight: 700, marginBottom: '1.2rem' }}>ویژگی‌های اصلی</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: '1rem' }}>
                {feats.map((f, i) => (
                  <span key={i} style={{ ...cpFeatChip, whiteSpace: 'normal', justifyContent: 'center' }}>
                    {f.icon && <Icon name={f.icon} size={13} style={{ color: 'var(--ink-faint)' }} />}
                    {f.k && <span className="faint">{f.k} :</span>}
                    <b style={{ color: 'var(--ink)' }}>{f.v}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* gallery + under-image strip */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem', flex: '0 0 auto' }}>
            <CompactGallery images={PCp.gallery} />
            <div style={{ width: '32rem', maxWidth: '42vw' }}><UnderImage sel={{ wid, qty, pkg }} hideTrust hideCash /></div>
          </div>
        </div>

        {children}
        </div>

        {/* sticky buy sidebar */}
        <aside className="zc-page__side">
          <CompactBuy w={w} pk={pk} qty={qty} setQty={setQty} onAdd={onAdd} />
        </aside>
      </div>

      <PackagingModal open={pkgModal} onClose={() => setPkgModal(false)} />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </section>
  );
}

Object.assign(window, { LayoutCompact, CompactGallery, CompactBuy });
