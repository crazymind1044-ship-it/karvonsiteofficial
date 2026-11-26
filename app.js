/**
 * KARVON SOLUTIONS S.R.L. — Main Application Logic v2.0
 * B2B Catalog (20 SKUs), Order/Proforma Cart Drawer (21% TVA, CSV & PDF Export),
 * ROI & ESG Calculator, Continuous 90-Day Botanical Simulator, Theme & UI System.
 */
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ======================================================================
       1. OFFICIAL KARVON SOLUTIONS 2026 B2B CATALOG (ALL 20 SKUs)
       ====================================================================== */
    const CATALOG = [
        // HoReCa & Food Delivery
        { code: 'KARV-H01', name: 'Cutii Pizza Eco-Pack', cat: 'horeca', catLabel: 'HoReCa & Delivery', price: 1.80, unit: 'buc', desc: '33×33 cm, micro-ondul rigid anti-grăsime, rezistență termică 95°C, fibră din paie de grâu.', minQty: 50 },
        { code: 'KARV-H02', name: 'Boluri Paste & Salată', cat: 'horeca', catLabel: 'HoReCa & Delivery', price: 2.40, unit: 'buc', desc: '1000 ml + capac inclus seria Karvon, barieră naturală Lyocell anti-scurgere.', minQty: 50 },
        { code: 'KARV-H03', name: 'Pahare Cafea Kraft', cat: 'horeca', catLabel: 'HoReCa & Delivery', price: 1.10, unit: 'buc', desc: '350 ml, perete dublu termoizolant cu capac inclus, fără strat de plastic PE.', minQty: 100 },
        { code: 'KARV-H05', name: 'Cutii Hamburger Eco-Pack', cat: 'horeca', catLabel: 'HoReCa & Delivery', price: 1.10, unit: 'buc', desc: '13×9 cm, structură rigidă anti-grăsime cu semințe active integrate.', minQty: 100 },
        { code: 'KARV-HO06-M', name: 'Pungă Cumpărături Kraft Medium', cat: 'horeca', catLabel: 'HoReCa & Retail', price: 2.80, unit: 'buc', desc: '25×11×32 cm, hârtie kraft densă cu mânere din bumbac organic.', minQty: 50 },
        { code: 'KARV-HO06-L', name: 'Pungă Cumpărături Kraft Large', cat: 'horeca', catLabel: 'HoReCa & Retail', price: 3.90, unit: 'buc', desc: '35×14×45 cm, capacitate mare pentru retail & food delivery, mânere bumbac organic.', minQty: 50 },

        // Hotel & Hospitality
        { code: 'KARV-HOT1', name: 'Karvon Kit Boxes', cat: 'hotel', catLabel: 'Hotel & Hospitality', price: 1.20, unit: 'buc', desc: 'Cutii micro-ondul eco-luxury pentru săpun artizanal, seturi dentare & cosmetice spa.', minQty: 50 },
        { code: 'KARV-HOT2', name: 'Breakfast Boxes', cat: 'hotel', catLabel: 'Hotel & Hospitality', price: 3.80, unit: 'buc', desc: 'Cutie Kraft pentru room-service și mic-dejun la pachet, cu mânere pliabile.', minQty: 50 },
        { code: 'KARV-HOT3', name: 'Sigilii Igienice Hârtie (Set 500)', cat: 'hotel', catLabel: 'Hotel & Hospitality', price: 28.00, unit: 'set', desc: 'Bande „Sealed for Safety” din hârtie biodegradabilă pentru prosoape și camere hotel.', minQty: 1 },
        { code: 'KARV-HOT4', name: 'Săculeți Lenjerie & Papuci (Set 100)', cat: 'hotel', catLabel: 'Hotel & Hospitality', price: 35.00, unit: 'set', desc: 'Pungi Kraft de protecție premium pentru camere hotel, SPA și resorturi.', minQty: 1 },

        // Industrial & E-Commerce
        { code: 'KARV-IND2', name: 'Cutii Heavy-Duty (500×400×300)', cat: 'ecommerce', catLabel: 'Industrial & E-Commerce', price: 6.50, unit: 'buc', desc: 'Double-wall 5 straturi CO5 din biomasă pentru stivuire grea și transport sigur.', minQty: 25 },
        { code: 'KARV-IND4', name: 'Bandă Kraft Eco-Tape (50mm×50m)', cat: 'ecommerce', catLabel: 'Industrial & E-Commerce', price: 12.00, unit: 'rolă', desc: 'Bandă adezivă kraft 100% reciclabilă cu adeziv ecologic pe bază de apă și cauciuc natural.', minQty: 5 },
        { code: 'KARV-IND5', name: 'Pufuleți Umplutură Eco-Fill (100L)', cat: 'ecommerce', catLabel: 'Industrial & E-Commerce', price: 45.00, unit: 'sac', desc: 'Sac 100L de pufuleți 100% biodegradabili din amidon vegetal, solubili instant în apă.', minQty: 1 },

        // Jewelry & Luxury
        { code: 'KARV-LUX01', name: 'Cutii Rigide Bijuterii (Inel/Cercei)', cat: 'luxury', catLabel: 'Jewelry & Luxury', price: 4.50, unit: 'buc', desc: 'Carton rigid eco-luxury cu pernuță din bumbac organic și bază plantabilă cu semințe.', minQty: 20 },
        { code: 'KARV-LUX02', name: 'Săculeți Catifea Organică / In', cat: 'luxury', catLabel: 'Jewelry & Luxury', price: 2.20, unit: 'buc', desc: 'In natural / bumbac organic fin cu șnur textil dublu pentru bijuterii și parfumerie.', minQty: 25 },
        { code: 'KARV-LUX03', name: 'Pungi Kraft Mini de Prezentare', cat: 'luxury', catLabel: 'Jewelry & Luxury', price: 1.50, unit: 'buc', desc: 'Kraft fin 160 g/m² cu cordeluță din bumbac organic — unboxing memorabil pentru boutique.', minQty: 50 },

        // Pachete B2B cu Discount
        { code: 'PACK-KARV01', name: 'Pachetul „HoReCa Express”', cat: 'pachete', catLabel: 'Pachet B2B', price: 1597.50, unit: 'pachet', desc: '500 Cutii Pizza + 300 Cutii Burger + 200 Boluri Paste & Salată. Economie directă -10%.', discount: '-10%', isBundle: true, minQty: 1 },
        { code: 'PACK-KARV02', name: 'Pachetul „Hotel Eco-Luxury”', cat: 'pachete', catLabel: 'Pachet B2B', price: 656.48, unit: 'pachet', desc: '200 Kit Boxes + 100 Breakfast Boxes + 2 Seturi Sigilii + 2 Seturi Săculeți. Economie -12%.', discount: '-12%', isBundle: true, minQty: 1 },
        { code: 'PACK-KARV03', name: 'Pachetul „Boutique Eco-Luxury”', cat: 'pachete', catLabel: 'Pachet B2B', price: 404.80, unit: 'pachet', desc: '50 Cutii Rigide Bijuterii + 50 Săculeți In/Catifea + 50 Pungi Mini Kraft. Economie -12%.', discount: '-12%', isBundle: true, minQty: 1 },
        { code: 'PACK-KARV04', name: 'Pachetul „E-Commerce Master Pack”', cat: 'pachete', catLabel: 'Pachet B2B', price: 807.50, unit: 'pachet', desc: '100 Cutii Heavy-Duty CO5 + 10 Benzi Eco-Tape + 3 Saci Eco-Fill 100L. Economie -15%.', discount: '-15%', isBundle: true, minQty: 1 }
    ];

    const VAT_RATE = 0.21;
    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem('karvon_b2b_cart') || '[]');
    } catch (_) { cart = []; }

    /* ======================================================================
       2. UTILITIES & TOAST
       ====================================================================== */
    const fmtRON = (num) => Number(num).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const fmtInt = (num) => Math.round(num).toLocaleString('ro-RO');

    let toastTimer;
    function showToast(msg) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.innerHTML = `<span style="color:var(--accent-emerald);">●</span> <span>${msg}</span>`;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    /* ======================================================================
       3. THEME SWITCHER (DARK ECO-LUXURY / LIGHT ORGANIC PAPER)
       ====================================================================== */
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('karvon_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    function updateThemeIcon(theme) {
        if (!themeBtn) return;
        themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Comută pe tema luminoasă' : 'Comută pe tema întunecată');
        themeBtn.innerHTML = theme === 'dark'
            ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
            : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('karvon_theme', next);
            updateThemeIcon(next);
            showToast(next === 'light' ? 'Mod Organic Paper activat' : 'Mod Eco-Luxury Dark activat');
        });
    }

    /* ======================================================================
       4. HEADER, MOBILE MENU, SCROLL PROGRESS & SCROLL-SPY
       ====================================================================== */
    const header = document.querySelector('.header');
    const scrollBar = document.getElementById('scroll-progress');
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
            mobileToggle.classList.toggle('active');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                mobileToggle.classList.remove('active');
            });
        });
    }

    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollBar && docH > 0) {
            scrollBar.style.width = `${Math.min(100, (scrollTop / docH) * 100)}%`;
        }
        if (header) header.classList.toggle('scrolled', scrollTop > 20);

        let currentId = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 130;
            if (scrollTop >= top) currentId = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }, { passive: true });

    /* ======================================================================
       5. CATALOG RENDERING, FILTERING & LIVE SEARCH
       ====================================================================== */
    const catalogGrid = document.getElementById('catalog-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('catalog-search-input');
    let activeCategory = 'all';
    let searchQuery = '';

    function renderCatalog() {
        if (!catalogGrid) return;
        const q = searchQuery.trim().toLowerCase();
        const filtered = CATALOG.filter(item => {
            const matchCat = activeCategory === 'all' || item.cat === activeCategory;
            const matchQ = !q || item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
            return matchCat && matchQ;
        });

        if (filtered.length === 0) {
            catalogGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">Nu am găsit produse pentru „${searchQuery}”. Încearcă alt termen sau cod SKU.</div>`;
            return;
        }

        catalogGrid.innerHTML = filtered.map(item => `
            <article class="sku-card ${item.isBundle ? 'is-bundle' : ''}">
                <div class="sku-top">
                    <span class="sku-cat">${item.catLabel}</span>
                    <span class="sku-code">${item.code}</span>
                </div>
                <h3 class="sku-title">${item.name}</h3>
                <p class="sku-desc">${item.desc}</p>
                <div class="sku-price-row">
                    <div class="sku-price">${fmtRON(item.price)} <small>RON / ${item.unit} + TVA</small></div>
                    ${item.discount ? `<span class="sku-discount">${item.discount}</span>` : ''}
                </div>
                <div class="sku-actions">
                    <input type="number" class="qty-input" value="${item.minQty}" min="1" max="100000" aria-label="Cantitate ${item.name}" data-qty-for="${item.code}">
                    ${!item.isBundle ? `<button class="btn-3d-chip" data-view-3d="${item.code}" title="Inspectează modelul 3D exact din catalog">🧊 3D</button>` : ''}
                    <button class="btn btn-primary btn-sm" style="flex:1;" data-add-sku="${item.code}">
                        + Coș B2B
                    </button>
                </div>
            </article>
        `).join('');

        catalogGrid.querySelectorAll('[data-add-sku]').forEach(btn => {
            btn.addEventListener('click', () => {
                const code = btn.getAttribute('data-add-sku');
                const qtyEl = catalogGrid.querySelector(`[data-qty-for="${code}"]`);
                const qty = Math.max(1, parseInt(qtyEl ? qtyEl.value : '1', 10) || 1);
                addToCart(code, qty);
            });
        });

        catalogGrid.querySelectorAll('[data-view-3d]').forEach(btn => {
            btn.addEventListener('click', () => {
                const code = btn.getAttribute('data-view-3d');
                if (window.KarvonStudio3D && window.KarvonStudio3D.openSku(code)) {
                    showToast(`Model 3D încărcat: ${code}`);
                }
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-cat') || 'all';
            renderCatalog();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value;
            renderCatalog();
        });
    }
    renderCatalog();

    // Connect 3D Studio "Add to Cart" button
    const btn3dAdd = document.getElementById('btn-3d-add-cart');
    if (btn3dAdd) {
        btn3dAdd.addEventListener('click', () => {
            const sku = btn3dAdd.getAttribute('data-sku') || 'KARV-H05';
            const prod = CATALOG.find(p => p.code === sku);
            addToCart(sku, prod ? prod.minQty : 10);
            openCart();
        });
    }

    /* ======================================================================
       6. B2B ORDER & PROFORMA CART DRAWER (21% TVA + CSV + PRINT PDF + MAILTO)
       ====================================================================== */
    const cartDrawer = document.getElementById('cart-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsBox = document.getElementById('cart-items-box');

    function saveCart() {
        try { localStorage.setItem('karvon_b2b_cart', JSON.stringify(cart)); } catch (_) {}
    }

    function addToCart(code, qty = 1) {
        const product = CATALOG.find(p => p.code === code);
        if (!product) return;
        const existing = cart.find(c => c.code === code);
        if (existing) existing.qty += qty;
        else cart.push({ code: product.code, name: product.name, price: product.price, unit: product.unit, qty });
        saveCart();
        renderCart();
        showToast(`Adăugat: ${qty} × ${product.name}`);
    }

    function updateCartQty(code, delta) {
        const idx = cart.findIndex(c => c.code === code);
        if (idx === -1) return;
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
        renderCart();
    }

    function getCartTotals() {
        const net = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
        const vat = Math.round(net * VAT_RATE * 100) / 100;
        const gross = Math.round((net + vat) * 100) / 100;
        return { net, vat, gross };
    }

    function renderCart() {
        const totalLines = cart.length;
        if (cartBadge) {
            cartBadge.textContent = totalLines;
            cartBadge.classList.toggle('empty', totalLines === 0);
        }

        if (!cartItemsBox) return;
        if (cart.length === 0) {
            cartItemsBox.innerHTML = `<div class="cart-empty">Coșul B2B este gol.<br>Selectează produse sau pachete din catalog pentru a genera comanda oficială.</div>`;
        } else {
            cartItemsBox.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <small>${item.code} • ${fmtRON(item.price)} RON/${item.unit} = <strong>${fmtRON(item.price * item.qty)} RON</strong></small>
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-mini-btn" data-cart-dec="${item.code}" aria-label="Scade">−</button>
                        <span class="mono" style="min-width:32px;text-align:center;font-size:0.84rem;">${item.qty}</span>
                        <button class="qty-mini-btn" data-cart-inc="${item.code}" aria-label="Crește">+</button>
                        <button class="qty-mini-btn" data-cart-del="${item.code}" aria-label="Șterge" style="color:var(--danger);">×</button>
                    </div>
                </div>
            `).join('');

            cartItemsBox.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => updateCartQty(b.getAttribute('data-cart-dec'), -1)));
            cartItemsBox.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => updateCartQty(b.getAttribute('data-cart-inc'), 1)));
            cartItemsBox.querySelectorAll('[data-cart-del]').forEach(b => b.addEventListener('click', () => {
                cart = cart.filter(c => c.code !== b.getAttribute('data-cart-del'));
                saveCart();
                renderCart();
            }));
        }

        const { net, vat, gross } = getCartTotals();
        const setTxt = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
        setTxt('cart-net', `${fmtRON(net)} RON`);
        setTxt('cart-vat', `${fmtRON(vat)} RON`);
        setTxt('cart-gross', `${fmtRON(gross)} RON`);
    }

    function openCart() {
        if (cartDrawer) cartDrawer.classList.add('open');
        if (drawerBackdrop) drawerBackdrop.classList.add('open');
    }
    function closeCart() {
        if (cartDrawer) cartDrawer.classList.remove('open');
        if (drawerBackdrop) drawerBackdrop.classList.remove('open');
    }

    if (openCartBtn) openCartBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCart);

    function getBuyerInfo() {
        const val = (id, fb) => { const e = document.getElementById(id); return (e && e.value.trim()) ? e.value.trim() : fb; };
        return {
            company: val('buyer-company', '[Nume Firmă Client]'),
            email: val('buyer-email', '[E-mail Client]'),
            cui: val('buyer-cui', '[CUI / CIF]'),
            reg: val('buyer-reg', '[Nr. Reg. ROCT]'),
            iban: val('buyer-iban', '[Cont IBAN ROCT]')
        };
    }

    async function submitToNetlify(paramsObj) {
        if (window.location.protocol === 'file:') {
            return { ok: false, offlineLocal: true };
        }
        const body = new URLSearchParams(paramsObj).toString();
        const res = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body
        });
        return { ok: res.ok, status: res.status };
    }

    // Export CSV (Excel compatible with UTF-8 BOM)
    const btnExportCsv = document.getElementById('btn-export-csv');
    if (btnExportCsv) {
        btnExportCsv.addEventListener('click', () => {
            if (cart.length === 0) return showToast('Adaugă cel puțin un produs în coș!');
            const buyer = getBuyerInfo();
            const { net, vat, gross } = getCartTotals();
            const rows = [
                ['FORMULAR DE COMANDA B2B - F.E. KARVON SOLUTIONS S.R.L.'],
                ['Furnizor', 'F.E. KARVON SOLUTIONS S.R.L.', 'CUI', '85261618', 'Reg. ROCT', 'J05/7118/2026', 'IBAN', 'RO26ROCT8526161817250001'],
                ['Client', buyer.company, 'CUI', buyer.cui, 'Reg. ROCT', buyer.reg, 'IBAN', buyer.iban],
                [],
                ['Nr. crt.', 'Cod SKU', 'Denumire produs / pachet', 'UM', 'Cantitate', 'Pret unitar (RON)', 'Valoare fara TVA (RON)', 'TVA 21% (RON)']
            ];
            cart.forEach((it, i) => {
                const lineNet = it.price * it.qty;
                const lineVat = Math.round(lineNet * VAT_RATE * 100) / 100;
                rows.push([i + 1, it.code, it.name, it.unit, it.qty, it.price.toFixed(2), lineNet.toFixed(2), lineVat.toFixed(2)]);
            });
            rows.push([]);
            rows.push(['', '', '', '', '', 'Valoare fara TVA', net.toFixed(2), '']);
            rows.push(['', '', '', '', '', 'TVA (21%)', vat.toFixed(2), '']);
            rows.push(['', '', '', '', '', 'TOTAL DE PLATA (RON)', gross.toFixed(2), '']);

            const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Comanda_KARVON_${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('Comanda Excel (.csv) a fost descărcată!');
        });
    }

    // Print / Save Proforma PDF
    const btnPrintProforma = document.getElementById('btn-print-proforma');
    if (btnPrintProforma) {
        btnPrintProforma.addEventListener('click', () => {
            if (cart.length === 0) return showToast('Adaugă cel puțin un produs în coș!');
            const buyer = getBuyerInfo();
            const { net, vat, gross } = getCartTotals();
            const dateStr = new Date().toLocaleDateString('ro-RO');
            const win = window.open('', '_blank', 'width=880,height=720');
            if (!win) return showToast('Permite ferestrele pop-up pentru a printa proforma.');
            win.document.write(`<!DOCTYPE html><html lang="ro"><head><meta charset="UTF-8"><title>Comandă Proformă KARVON Solutions</title>
            <style>body{font-family:Arial,sans-serif;padding:32px;color:#111;max-width:800px;margin:0 auto}h1{color:#123322;margin:0 0 6px}
            .head{display:flex;justify-content:space-between;border-bottom:2px solid #16803c;padding-bottom:14px;margin-bottom:20px}
            .cols{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;font-size:13px}
            .box{background:#f7f9f7;padding:14px;border-radius:8px;border:1px solid #d5e2d8}
            table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #ccd8cf;padding:8px 10px;text-align:left}
            th{background:#123322;color:#fff}.r{text-align:right}.tot{margin-top:16px;text-align:right;font-size:14px}
            .grand{font-size:18px;font-weight:bold;color:#16803c;margin-top:6px}</style></head><body>
            <div class="head"><div><h1>F.E. KARVON SOLUTIONS S.R.L.</h1><div style="font-size:12px;color:#555;">Ambalaje Eco-Luxury din Biomasă • #PlantYourOrder</div></div>
            <div style="text-align:right;font-size:13px;"><strong>COMANDĂ / PROFORMĂ B2B</strong><br>Data: ${dateStr}</div></div>
            <div class="cols">
              <div class="box"><strong>FURNIZOR:</strong><br>F.E. KARVON SOLUTIONS S.R.L.<br>CUI: 85261618 | Reg. ROCT: J05/7118/2026<br>CAEN: 1725 | Beiuș, Str. Ioan Ciordaș nr. 5, Bihor<br>IBAN: RO26ROCT8526161817250001 (ROCT)</div>
              <div class="box"><strong>CUMPĂRĂTOR:</strong><br>${buyer.company}<br>CUI: ${buyer.cui} | Reg. ROCT: ${buyer.reg}<br>IBAN: ${buyer.iban}</div>
            </div>
            <table><thead><tr><th>Nr.</th><th>Cod</th><th>Denumire Produs / Pachet</th><th>UM</th><th class="r">Cant.</th><th class="r">Preț unitar</th><th class="r">Valoare</th><th class="r">TVA 21%</th></tr></thead><tbody>
            ${cart.map((it, i) => {
                const ln = it.price * it.qty;
                const lv = Math.round(ln * VAT_RATE * 100) / 100;
                return `<tr><td>${i + 1}</td><td>${it.code}</td><td>${it.name}</td><td>${it.unit}</td><td class="r">${it.qty}</td><td class="r">${fmtRON(it.price)}</td><td class="r">${fmtRON(ln)}</td><td class="r">${fmtRON(lv)}</td></tr>`;
            }).join('')}
            </tbody></table>
            <div class="tot"><div>Valoare fără TVA: <strong>${fmtRON(net)} RON</strong></div><div>TVA (21%): <strong>${fmtRON(vat)} RON</strong></div><div class="grand">TOTAL DE PLATĂ: ${fmtRON(gross)} RON</div></div>
            <script>window.onload=function(){window.print();}</script></body></html>`);
            win.document.close();
        });
    }

    // Send via Email (mailto)
    const btnSendMail = document.getElementById('btn-send-order-email');
    if (btnSendMail) {
        btnSendMail.addEventListener('click', () => {
            if (cart.length === 0) return showToast('Adaugă cel puțin un produs în coș!');
            const buyer = getBuyerInfo();
            const { net, vat, gross } = getCartTotals();
            const lines = cart.map((it, i) => `${i + 1}. ${it.name} [${it.code}] — ${it.qty} ${it.unit} x ${fmtRON(it.price)} RON = ${fmtRON(it.price * it.qty)} RON`).join('\n');
            const subject = encodeURIComponent(`Comandă Oficială B2B — ${buyer.company} către F.E. KARVON SOLUTIONS S.R.L.`);
            const body = encodeURIComponent(
`Bună ziua, echipa KARVON Solutions!

Dorim să plasăm următoarea comandă oficială B2B:

${lines}

Valoare fără TVA: ${fmtRON(net)} RON
TVA (21%): ${fmtRON(vat)} RON
TOTAL DE PLATĂ: ${fmtRON(gross)} RON

Date fiscale cumpărător:
Denumire: ${buyer.company}
CUI: ${buyer.cui}
Nr. Reg. ROCT: ${buyer.reg}
IBAN ROCT: ${buyer.iban}

Vă rugăm să ne emiteți Factura Fiscală aferentă. Mulțumim!`
            );
            window.location.href = `mailto:karvonsolutions@gmail.com?subject=${subject}&body=${body}`;
            showToast('Se deschide clientul de e-mail cu comanda pre-completată!');
        });
    }

    // Submit B2B Cart directly to Netlify Forms (`comenzi-b2b`)
    const btnOrderNetlify = document.getElementById('btn-submit-order-netlify');
    const orderFeedback = document.getElementById('order-feedback');
    if (btnOrderNetlify) {
        btnOrderNetlify.addEventListener('click', async () => {
            if (cart.length === 0) return showToast('Adaugă cel puțin un produs în coș!');
            const companyInput = document.getElementById('buyer-company');
            const emailInput = document.getElementById('buyer-email');
            if (!companyInput.value.trim() || !emailInput.value.trim()) {
                showToast('Completează denumirea firmei și e-mailul înainte de trimitere!');
                (!companyInput.value.trim() ? companyInput : emailInput).focus();
                return;
            }

            const buyer = getBuyerInfo();
            const { net, vat, gross } = getCartTotals();
            const summary = cart.map((it, i) =>
                `${i + 1}. ${it.name} [${it.code}] — ${it.qty} ${it.unit} x ${fmtRON(it.price)} RON = ${fmtRON(it.price * it.qty)} RON`
            ).join('\n');

            const origLabel = btnOrderNetlify.textContent;
            btnOrderNetlify.disabled = true;
            btnOrderNetlify.textContent = 'Se trimite comanda...';

            try {
                const res = await submitToNetlify({
                    'form-name': 'comenzi-b2b',
                    'bot-field': '',
                    'firma_client': buyer.company,
                    'email_client': buyer.email,
                    'cui_client': buyer.cui,
                    'reg_roct': buyer.reg,
                    'iban_client': buyer.iban,
                    'produse_comandate': summary,
                    'valoare_fara_tva': `${fmtRON(net)} RON`,
                    'tva_21': `${fmtRON(vat)} RON`,
                    'total_de_plata': `${fmtRON(gross)} RON`
                });

                if (orderFeedback) {
                    if (res.ok) {
                        orderFeedback.textContent = `✅ Comanda B2B (${fmtRON(gross)} RON) a fost înregistrată cu succes în panoul KARVON Solutions! Vei primi confirmarea pe ${buyer.email}.`;
                        showToast('Comandă B2B trimisă cu succes pe Netlify!');
                    } else if (res.offlineLocal) {
                        orderFeedback.textContent = 'ℹ️ Ești în previzualizare locală (file://). După ce urci site-ul pe Netlify, acest buton salvează comanda automat în Netlify Forms (comenzi-b2b).';
                        showToast('Test local: încarcă pe Netlify pentru trimitere live!');
                    } else {
                        throw new Error('Netlify response ' + res.status);
                    }
                    orderFeedback.classList.add('show');
                }
            } catch (err) {
                if (orderFeedback) {
                    orderFeedback.textContent = '⚠️ Nu s-a putut trimite automat. Folosește butonul „Trimite și prin aplicația de E-mail” sau Export Excel.';
                    orderFeedback.classList.add('show');
                }
                showToast('Eroare conexiune — folosește opțiunea de e-mail.');
            } finally {
                btnOrderNetlify.disabled = false;
                btnOrderNetlify.textContent = origLabel;
            }
        });
    }
    renderCart();

    /* ======================================================================
       7. UPGRADED ROI & ESG IMPACT CALCULATOR
       ====================================================================== */
    const calcProd = document.getElementById('calc-product');
    const calcQty = document.getElementById('calc-quantity');
    const calcSlider = document.getElementById('calc-slider');

    function updateCalculator() {
        if (!calcProd || !calcQty) return;
        const opt = calcProd.options[calcProd.selectedIndex];
        const unitKg = parseFloat(opt.getAttribute('data-weight')) || 0.025;
        const unitPrice = parseFloat(opt.getAttribute('data-price')) || 2.50;
        const qty = Math.max(100, parseInt(calcQty.value, 10) || 0);

        const plasticMonthKg = qty * unitKg;
        const plasticYearKg = plasticMonthKg * 12;
        const taxEurYear = plasticYearKg * 0.80;           // 0.80 EUR / kg EU EPR Plastic Tax
        const taxRonYear = taxEurYear * 4.97;
        const co2SavedKg = plasticYearKg * 3.1;            // ~3.1 kg CO2 saved per kg conventional plastic replaced
        const seedsYear = qty * 12 * (calcProd.value === 'pufuleti' ? 10 : 1);
        const meadowSqm = Math.max(1, Math.round(seedsYear / 45)); // ~45 wildflower seeds per m²
        const monthlyNet = qty * unitPrice;
        const monthlyGross = monthlyNet * (1 + VAT_RATE);

        const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        set('out-plastic', `${fmtInt(plasticYearKg)} kg / an`);
        set('out-tax', `€ ${fmtInt(taxEurYear)}`);
        set('out-tax-ron', `${fmtInt(taxRonYear)} RON economisiți anual`);
        set('out-co2', `${fmtInt(co2SavedKg)} kg CO₂`);
        set('out-seeds', `${fmtInt(seedsYear)} semințe`);
        set('out-meadow', `≈ ${fmtInt(meadowSqm)} m² pajiște flori`);
        set('out-cost', `${fmtRON(monthlyNet)} RON`);
        set('out-cost-gross', `${fmtRON(monthlyGross)} RON cu TVA 21%`);

        // Visual comparison bars
        set('bar-plastic-label', `€ ${fmtInt(taxEurYear)} / an penalitate EPR`);
        set('bar-karvon-label', `€ 0 / an (100% scutit)`);
        const barDanger = document.getElementById('bar-danger-fill');
        const barEco = document.getElementById('bar-eco-fill');
        if (barDanger) barDanger.style.width = `${Math.min(100, Math.max(18, (taxEurYear / 15000) * 100))}%`;
        if (barEco) barEco.style.width = '4%';
    }

    if (calcQty && calcSlider) {
        calcQty.addEventListener('input', () => {
            calcSlider.value = Math.min(100000, Math.max(500, calcQty.value || 500));
            updateCalculator();
        });
        calcSlider.addEventListener('input', () => {
            calcQty.value = calcSlider.value;
            updateCalculator();
        });
    }
    if (calcProd) calcProd.addEventListener('change', updateCalculator);
    updateCalculator();

    /* ======================================================================
       8. CONTINUOUS 90-DAY #PLANTYOURORDER BOTANICAL SVG SIMULATOR
       ====================================================================== */
    const daySlider = document.getElementById('plant-day-slider');
    const dayLabel = document.getElementById('plant-day-badge');
    const dayDesc = document.getElementById('stage-desc');
    const presetBtns = document.querySelectorAll('[data-plant-day]');
    const tSteps = document.querySelectorAll('.t-step');

    function updatePlantSim(day) {
        const d = Math.max(1, Math.min(90, parseInt(day, 10) || 1));
        if (daySlider) daySlider.value = d;
        if (dayLabel) dayLabel.textContent = `Ziua ${d} / 90`;

        // Normalize progress values
        const pPkg = Math.max(0, 1 - (d - 1) / 48);           // Box fades out by Day 49
        const pRoots = Math.max(0, Math.min(1, (d - 8) / 38)); // Roots grow Day 8 -> 46
        const pStem = Math.max(0, Math.min(1, (d - 16) / 46)); // Stem grows Day 16 -> 62
        const pLeaves = Math.max(0, Math.min(1, (d - 28) / 36)); // Leaves Day 28 -> 64
        const pBloom = Math.max(0, Math.min(1, (d - 55) / 35));  // Flowers Day 55 -> 90

        const pkgEl = document.getElementById('svg-pkg');
        const rootsEl = document.getElementById('svg-roots');
        const stemEl = document.getElementById('svg-stem');
        const leavesEl = document.getElementById('svg-leaves');
        const bloomsEl = document.getElementById('svg-blooms');

        if (pkgEl) {
            pkgEl.style.opacity = pPkg.toFixed(2);
            pkgEl.setAttribute('transform', `translate(0, ${(1 - pPkg) * 18}) scale(${0.7 + pPkg * 0.3})`);
        }
        if (rootsEl) {
            rootsEl.style.opacity = pRoots.toFixed(2);
            rootsEl.setAttribute('transform', `translate(160, 205) scale(${0.2 + pRoots * 0.8}, ${pRoots}) translate(-160, -205)`);
        }
        if (stemEl) {
            stemEl.style.opacity = pStem > 0.02 ? '1' : '0';
            stemEl.setAttribute('transform', `translate(160, 204) scale(1, ${Math.max(0.01, pStem)}) translate(-160, -204)`);
        }
        if (leavesEl) {
            leavesEl.style.opacity = pLeaves.toFixed(2);
            leavesEl.setAttribute('transform', `translate(160, 145) scale(${pLeaves}) translate(-160, -145)`);
        }
        if (bloomsEl) {
            bloomsEl.style.opacity = pBloom.toFixed(2);
            bloomsEl.setAttribute('transform', `translate(160, 72) scale(${0.1 + pBloom * 0.9}) translate(-160, -72)`);
        }

        // Dynamic stage narration
        let msg = '';
        let activeIdx = 0;
        if (d < 15) {
            msg = `Ziua ${d}: Ambalajul KARVON este plasat în sol și udat. Fibrele din paie de grâu absorb umiditatea, pregătind descompunerea naturală.`;
            activeIdx = 0;
        } else if (d < 45) {
            msg = `Ziua ${d}: Structura biodegradabilă se dezintegrează rapid fără microplastic, eliberând nutrienți în sol. Semințele active germinează și prind rădăcini.`;
            activeIdx = 1;
        } else if (d < 70) {
            msg = `Ziua ${d}: Ambalajul s-a transformat complet în humus natural. Tulpina și frunzele cresc viguros datorită nutrienților din biomasa de grâu.`;
            activeIdx = 1;
        } else {
            msg = `Ziua ${d}: Zero deșeuri! În locul ambalajului folosit, florile sălbatice și ierburile aromatice sunt în plină înflorire. #PlantYourOrder`;
            activeIdx = 2;
        }
        if (dayDesc) dayDesc.textContent = msg;

        tSteps.forEach((step, idx) => step.classList.toggle('active', idx === activeIdx));
        presetBtns.forEach(btn => btn.classList.toggle('active', parseInt(btn.getAttribute('data-plant-day'), 10) === d));
    }

    if (daySlider) daySlider.addEventListener('input', () => updatePlantSim(daySlider.value));
    presetBtns.forEach(btn => btn.addEventListener('click', () => updatePlantSim(btn.getAttribute('data-plant-day'))));
    tSteps.forEach(step => step.addEventListener('click', () => updatePlantSim(step.getAttribute('data-day'))));
    updatePlantSim(1);

    /* ======================================================================
       9. CLICK-TO-COPY FISCAL DATA (ROCT)
       ====================================================================== */
    document.querySelectorAll('[data-copy]').forEach(el => {
        el.addEventListener('click', () => {
            const val = el.getAttribute('data-copy');
            if (!val) return;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(val).then(() => showToast(`Copiat în clipboard: ${val}`));
            } else {
                showToast(`Date: ${val}`);
            }
        });
    });

    /* ======================================================================
       10. FAQ ACCORDION
       ====================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const q = item.querySelector('.faq-q');
        const a = item.querySelector('.faq-a');
        if (!q || !a) return;
        q.addEventListener('click', () => {
            const open = item.classList.contains('active');
            faqItems.forEach(other => {
                other.classList.remove('active');
                const oa = other.querySelector('.faq-a');
                if (oa) oa.style.maxHeight = '0px';
            });
            if (!open) {
                item.classList.add('active');
                a.style.maxHeight = `${a.scrollHeight}px`;
            }
        });
    });

    /* ======================================================================
       11. CONTACT / DEMO KIT FORM (NETLIFY FORMS INTEGRATED)
       ====================================================================== */
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const contactSubmitBtn = document.getElementById('contact-submit-btn');
    if (contactForm) {
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const comp = document.getElementById('contact-company').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const type = document.getElementById('contact-type').selectedOptions[0].text;
            const msg = document.getElementById('contact-message').value.trim();

            const mailSub = encodeURIComponent(`[Site KARVON] ${type} — ${comp}`);
            const mailBody = encodeURIComponent(`Nume: ${name}\nCompanie: ${comp}\nEmail: ${email}\nTip solicitare: ${type}\n\nMesaj:\n${msg}`);
            const quickLink = document.getElementById('form-mailto-link');
            if (quickLink) {
                quickLink.href = `mailto:karvonsolutions@gmail.com?subject=${mailSub}&body=${mailBody}`;
            }

            const origTxt = contactSubmitBtn ? contactSubmitBtn.textContent : 'Trimite Solicitarea';
            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = true;
                contactSubmitBtn.textContent = 'Se trimite...';
            }

            try {
                const formData = new FormData(contactForm);
                formData.set('form-name', 'contact');
                const res = await submitToNetlify(formData);

                if (feedback) {
                    if (res.ok) {
                        feedback.textContent = `✅ Mulțumim, ${name}! Solicitarea pentru ${comp} (${type}) a fost salvată în panoul KARVON (Netlify Forms). Te contactăm la ${email} în cel mai scurt timp.`;
                        showToast('Solicitare salvată în Netlify Forms!');
                        contactForm.reset();
                    } else if (res.offlineLocal) {
                        feedback.textContent = `ℹ️ Mod previzualizare locală: formularul „contact” este configurat corect cu Netlify Forms. Odată urcat pe Netlify, datele se salvează automat în dashboard (sau poți folosi linkul de e-mail de mai jos).`;
                        showToast('Configurat pentru Netlify Forms — urcă pe Netlify pentru trimitere live!');
                        if (quickLink) quickLink.style.display = 'inline-flex';
                    } else {
                        throw new Error('HTTP ' + res.status);
                    }
                    feedback.classList.add('show');
                }
            } catch (err) {
                if (feedback) {
                    feedback.textContent = `⚠️ Conexiunea automată a eșuat. Apasă butonul de mai jos pentru a trimite direct pe e-mail către karvonsolutions@gmail.com.`;
                    feedback.classList.add('show');
                }
                if (quickLink) quickLink.style.display = 'inline-flex';
                showToast('Eroare la trimitere — folosește butonul de E-mail!');
            } finally {
                if (contactSubmitBtn) {
                    contactSubmitBtn.disabled = false;
                    contactSubmitBtn.textContent = origTxt;
                }
            }
        });
    }

    /* ======================================================================
       12. SCROLL REVEAL & COUNTER ANIMATIONS
       ====================================================================== */
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
});
