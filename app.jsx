/* دشت‌زاد — root app: cart, toast, sticky bar, announcement bar */
const { useState: useStateA, useEffect: useEffectA, useRef: useRefA } = React;
const { PRODUCT: PA, toFa: toFaA } = window.DASHTZAD;

function App() {
  const [cart, setCart] = useStateA(() => {
    try { return JSON.parse(localStorage.getItem('dz_cart')) || []; } catch (e) { return []; }
  });
  const [cartOpen, setCartOpen] = useStateA(false);
  const [toast, setToast] = useStateA({ show: false, msg: '' });
  const [sel, setSel] = useStateA(() => {
    const pop = PA.weights.find(w => w.popular) || PA.weights[0];
    return { wid: pop.id, qty: 1, pkg: 'zip' };
  });
  const [showSticky, setShowSticky] = useStateA(false);
  const buyRef = useRefA(null);

  useEffectA(() => { try { localStorage.setItem('dz_cart', JSON.stringify(cart)); } catch (e) {} }, [cart]);

  useEffectA(() => {
    function onScroll() {
      const el = buyRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setShowSticky(r.top < 0 && r.bottom < 130);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function flash(msg) {
    setToast({ show: true, msg });
    clearTimeout(window.__dzToast);
    window.__dzToast = setTimeout(() => setToast(t => ({ ...t, show: false })), 2200);
  }

  function addToCart(payload) {
    if (payload.related) {
      const r = payload.related;
      setCart(c => mergeItem(c, { key: 'rel-' + r.id, name: r.name, variant: '۲۵۰ گرم', unit: r.price, qty: 1 }));
      flash('«' + r.name + '» به سبد اضافه شد');
      setCartOpen(true);
      return;
    }
    const w = PA.weights.find(x => x.id === payload.wid);
    const pk = PA.packaging.find(p => p.id === payload.pkg);
    const variant = w.label + (pk && pk.id !== 'zip' ? ' · ' + pk.label : '');
    setCart(c => mergeItem(c, { key: payload.wid + payload.pkg, name: PA.name, variant, unit: payload.unit, qty: payload.qty }));
    flash('به سبد خرید اضافه شد');
    setCartOpen(true);
  }

  function mergeItem(c, item) {
    const idx = c.findIndex(x => x.key === item.key);
    if (idx >= 0) { const next = [...c]; next[idx] = { ...next[idx], qty: next[idx].qty + item.qty }; return next; }
    return [...c, item];
  }

  const setQty = (i, q) => setCart(c => c.map((it, j) => j === i ? { ...it, qty: q } : it));
  const removeItem = (i) => setCart(c => c.filter((_, j) => j !== i));
  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <React.Fragment>
      <Header cartCount={cartCount} onCart={() => setCartOpen(true)} />

      <Crumbs />

      <LayoutCompact onAdd={addToCart}>
        <ClassicBody onAdd={addToCart} />
      </LayoutCompact>

      <PaymentTrust />
      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart} onQty={setQty} onRemove={removeItem} />
      <Toast msg={toast.msg} show={toast.show} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
