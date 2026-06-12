/* دشت‌زاد — صفحه محصول (چیدمان کلاسیک) */
const { PRODUCT: P } = window.DASHTZAD;

function SectionHead({ kicker, title, center, style }) {
  return (
    <div style={{ marginBottom: 28, textAlign: center ? 'center' : 'start', ...style }}>
      <span className="sec__kicker">{kicker}</span>
      <h2 className="sec__title">{title}</h2>
    </div>
  );
}

/* ============================================================
   چیدمان کلاسیک معتبر
   ============================================================ */
function LayoutClassic({ onAdd, sel, setSel, buyRef }) {
  return (
    <main className="rise">
      <Crumbs />
      {/* Hero */}
      <section className="wrap" style={{ paddingBottom: 18 }}>
        <div className="dz-hero">
          <Gallery images={P.gallery} layout="side" />
          <div className="dz-buycol">
            <div>
              <span className="muted" style={{ fontSize: 13.5, fontWeight: 600 }}>{P.line} · {P.origin}</span>
              <h1 className="display" style={{ fontSize: 'clamp(30px,4.5vw,46px)', fontWeight: 700, lineHeight: 1.28, margin: '4px 0 4px' }}>{P.name}</h1>
              <div className="latin-sub" style={{ direction: 'ltr', textAlign: 'start', fontSize: 14, letterSpacing: '.04em', color: 'var(--ink-faint)', marginBottom: 16 }}>{P.latin}</div>
              <RatingLine />
            </div>
            <p className="muted" style={{ fontSize: 16.5, lineHeight: 1.9, textWrap: 'pretty' }}>{P.tagline}</p>
            <BadgeRow />
            <div style={{ height: 1, background: 'var(--hair)' }} />
            <BuyBox onAdd={onAdd} sel={sel} setSel={setSel} anchorRef={buyRef} />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="wrap" style={{ padding: '20px 0' }}>
        <div className="card" style={{ padding: '22px 26px' }}><TrustStrip /></div>
      </section>

      {/* Highlights */}
      <section className="wrap sec"><SectionHead kicker="چرا دشت‌زاد" title="ویژگی‌های این محصول" /><Highlights /></section>

      {/* Story */}
      <section style={{ background: 'var(--paper-2)' }}><div className="wrap sec"><Story withImage /></div></section>

      {/* Specs + Nutrition */}
      <section className="wrap sec">
        <SectionHead kicker="جزئیات" title="مشخصات و ارزش غذایی" />
        <div className="dz-detail">
          <Specs /><Nutrition variant="table" />
        </div>
      </section>

      {/* Reviews */}
      <section style={{ background: 'var(--paper-2)' }}><div className="wrap sec"><SectionHead kicker="تجربهٔ مشتریان" title="دیدگاه خریداران" /><Reviews /></div></section>

      {/* Related */}
      <section className="wrap sec"><SectionHead kicker="شاید بپسندید" title="محصولات مرتبط" /><Related onAdd={onAdd} /></section>

      {/* FAQ */}
      <section className="wrap sec" style={{ paddingTop: 0 }}><SectionHead kicker="راهنما" title="سؤالات متداول" center /><FAQ /></section>
    </main>
  );
}

Object.assign(window, { SectionHead, LayoutClassic });
