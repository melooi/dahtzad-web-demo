/* دشت‌زاد — صفحه محصول (چیدمان کلاسیک) */
const { PRODUCT: P } = window.DASHTZAD;

function SectionHead({ kicker, title, center, style }) {
  return (
    <div style={{ marginBottom: 28, textAlign: center ? 'center' : 'start', ...style }}>
      <span className="sec__kicker">{kicker}</span>
      <h2 className="sec__title" style={{ fontSize: "25px" }}>{title}</h2>
    </div>);

}

/* اطلاعات نگهداری و فرآوری */
function CareInfo() {
  const rows = [
  { icon: 'scissors', k: 'زمان چیدن', v: 'اواخر تابستان، در اوج رسیدگی میوه روی درخت' },
  { icon: 'sun', k: 'روش خشک‌کردن', v: 'با گرمای ملایم خشک می‌شود؛ بدون گوگرد و بدون افزودنی' },
  { icon: 'pack', k: 'روش نگهداری', v: 'در ظرف دربسته، جای خشک و خنک و دور از نور مستقیم آفتاب' },
  { icon: 'shield', k: 'ماندگاری', v: '۱۲ ماه از تاریخ بسته‌بندی' }];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
      {rows.map((r, i) =>
      <div key={i} style={{ display: 'flex', gap: '1.4rem', alignItems: 'flex-start' }}>
          <span style={{ width: '4.4rem', height: '4.4rem', borderRadius: 'var(--r-sm)', background: 'var(--green-soft)', color: 'var(--green-deep)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}><Icon name={r.icon} size={20} /></span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.55rem' }}>{r.k}</div>
            <div className="muted" style={{ fontSize: '1.4rem', lineHeight: 1.8, marginTop: 2, textWrap: 'pretty' }}>{r.v}</div>
          </div>
        </div>
      )}
    </div>);

}

/* آکوردئون جزئیات — روی هر بخش کلیک کنیم جدولش باز می‌شود */
function DetailsAccordion() {
  const items = [
  { id: 'spec', title: 'مشخصات محصول', icon: 'pack', body: <Specs bare /> },
  { id: 'nut', title: 'ارزش غذایی', icon: 'leaf', body: <Nutrition variant="table" bare /> },
  { id: 'care', title: 'نگهداری و فرآوری', icon: 'shield', body: <CareInfo /> }];

  const [open, setOpen] = React.useState('spec');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id} className="card" style={{ overflow: 'hidden', borderColor: isOpen ? 'var(--hair-strong)' : 'var(--hair)' }}>
            <button onClick={() => setOpen(isOpen ? null : it.id)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '1.8rem 2.2rem', textAlign: 'start', fontWeight: 700, fontSize: '1.8rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ width: '3.6rem', height: '3.6rem', borderRadius: 'var(--r-sm)', display: 'grid', placeItems: 'center', background: isOpen ? 'var(--green-soft)' : 'var(--paper-2)', color: isOpen ? 'var(--green-deep)' : 'var(--ink-soft)', transition: 'all .2s' }}><Icon name={it.icon} size={18} /></span>
                {it.title}
              </span>
              <span style={{ color: 'var(--green)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flex: '0 0 auto' }}><Icon name="chevronD" size={20} /></span>
            </button>
            <div style={{ maxHeight: isOpen ? 1600 : 0, overflow: 'hidden', transition: 'max-height .35s ease' }}>
              <div style={{ padding: '0 2.2rem 2.2rem' }}>{it.body}</div>
            </div>
          </div>);

      })}
    </div>);

}

/* ============================================================
   بدنهٔ صفحهٔ محصول — داخل ستون اصلی کنار سایدبار خرید
   ============================================================ */
function ClassicBody({ onAdd }) {
  return (
    <React.Fragment>
      {/* Features + specs (accordion) */}
      <section className="sec" style={{ paddingTop: '1.2rem' }}>
        <SectionHead kicker="جزئیات محصول" title="ویژگی‌ها و مشخصات" />
        <DetailsAccordion />
      </section>

      {/* Reviews */}
      <section id="reviews-section" className="sec" style={{ background: 'var(--paper-2)', borderRadius: 'var(--r-lg)', paddingInline: 'clamp(1.6rem,3vw,3.2rem)', scrollMarginTop: '2rem' }}>
        <SectionHead kicker="تجربهٔ مشتریان" title="دیدگاه خریداران" />
        <Reviews />
      </section>

      {/* Questions / Q&A */}
      <section id="questions-section" className="sec" style={{ scrollMarginTop: '2rem' }}>
        <SectionHead kicker="پرسش و پاسخ" title="پرسش‌های خریداران" />
        <Questions />
      </section>

      {/* Related */}
      <section id="related-section" className="sec" style={{ scrollMarginTop: '2rem' }}><SectionHead kicker="شاید بپسندید" title="محصولات مرتبط" /><Related onAdd={onAdd} /></section>

      {/* FAQ */}
      <section className="sec" style={{ paddingTop: 0 }}><SectionHead kicker="راهنما" title="سؤالات متداول" center /><FAQ /></section>
    </React.Fragment>);

}

/* ============================================================
   نمای کلاسیک کامل — پایین صفحه، تمام‌عرض
   ============================================================ */
function ClassicHero({ onAdd, sel, setSel, buyRef }) {
  return (
    <section className="wrap sec" style={{ borderTop: '1px solid var(--hair)' }}>
      <SectionHead kicker="نمای کلاسیک" title="صفحهٔ محصول — چیدمان کامل" />
      <div className="dz-hero">
        <div>
          <Gallery images={P.gallery} layout="side" />
          <UnderImage sel={sel} hideTrust />
        </div>
        <div className="dz-buycol">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <h1 className="display" style={{ fontWeight: 700, lineHeight: 1.25, margin: 0, fontSize: "20px" }}>{P.name}</h1>
            <div className="latin-sub" style={{ direction: 'ltr', fontSize: '1.4rem', letterSpacing: '.04em', color: 'var(--ink-faint)', textAlign: "right" }}>{P.latin}</div>
            <RatingLine />
          </div>
          <div style={{ height: 1, background: 'var(--hair)' }} />
          <BuyBox onAdd={onAdd} sel={sel} setSel={setSel} anchorRef={buyRef} />
        </div>
      </div>
    </section>);

}

Object.assign(window, { SectionHead, ClassicBody, ClassicHero });