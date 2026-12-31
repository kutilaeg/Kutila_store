(() => {
  'use strict';

  const CONFIG = {
    waPhone: '201212279357',
    shippingFee: 100,
    freeShippingThreshold: 1500,
    storageCartKey: 'kutilaCart',
    storageWishKey: 'kutilaWishlist',
    storageCustomerKey: 'kutilaCustomer'
  };

  const QUICK_GROUPS = {
    face: {
      label: 'العناية بالوجه والبشرة',
      sections: ['cleansers', 'serums', 'skincreams', 'sunscreen', 'masks']
    },
    hair: {
      label: 'العناية بالشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'tonics', 'hairdyes', 'hairstyling']
    },
    body: {
      label: 'منتجات الجسم',
      sections: ['bodycreams', 'bodyoils', 'bodyscrubs', 'deodorant', 'shaving']
    },
    foot: {
      label: 'منتجات القدم واليدين',
      sections: ['footcreams', 'footmasks', 'foottools', 'handcreams']
    }
  };

  const CONCERN_RULES = {
    acne: {
      label: 'حبوب وبثور',
      sections: ['cleansers', 'serums', 'skincreams', 'masks', 'tonics'],
      keywords: ['acne', 'salicylic', 'tea tree', 'centella', 'cica', 'sebum', 'panthenol', 'charcoal', 'zinc', 'zink', 'حبوب', 'بثور', 'مسام', 'سنتيلا', 'فحم', 'بانثينول', 'زنك', 'احمرار', 'متهيج', 'دهني', 'مهدئ', 'شوائب']
    },
    darkface: {
      label: 'تصبغات وإشراقة للوجه',
      sections: ['cleansers', 'serums', 'skincreams', 'masks'],
      keywords: ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'bright', 'glow', 'radiat', 'lemon', 'calamansi', 'فيتامين سي', 'نياسيناميد', 'جلوتاثيون', 'تفتيح', 'اشراق', 'نضاره', 'تصبغات', 'بقع']
    },
    darkbody: {
      label: 'تفتيح وتصبغات الجسم',
      sections: ['bodycreams', 'bodyoils', 'bodyscrubs'],
      keywords: []
    },
    dryface: {
      label: 'جفاف وترطيب الوجه',
      sections: ['cleansers', 'serums', 'skincreams', 'masks'],
      keywords: ['hyaluronic', 'ceramide', 'moistur', 'hydra', 'panthenol', 'collagen', 'milk', 'snail', 'relief', 'aloe', 'هيالورونيك', 'سيراميد', 'بانثينول', 'كولاجين', 'ترطيب', 'مرطب', 'جفاف', 'حلزون', 'صبار', 'ناعم']
    },
    drybody: {
      label: 'جفاف وترطيب الجسم',
      sections: ['bodycreams', 'bodyoils', 'handcreams', 'footcreams'],
      keywords: []
    },
    dryhair: {
      label: 'جفاف وهيشان الشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'hairstyling'],
      keywords: ['mask', 'argan', 'keratin', 'oil', 'repair', 'hydra', 'frizz', 'leave-in', 'spulung', 'conditioner', 'aloe', 'coconut', 'wax', 'sleek', 'ماسك', 'ارجان', 'كيراتين', 'زيت', 'بلسم', 'ترطيب', 'جاف', 'هيشان', 'بيبي هير', 'تلف', 'جوز هند', 'صبار']
    },
    hair: {
      label: 'كل منتجات الشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'tonics', 'hairdyes', 'hairstyling'],
      keywords: []
    }
  };

  const state = {
    products: [],
    productMap: new Map(),
    sections: [],
    sectionMap: new Map(),
    cart: loadJson(CONFIG.storageCartKey, {}),
    wishlist: new Set(loadJson(CONFIG.storageWishKey, [])),
    filters: {
      section: 'all',
      quickGroup: '',
      concern: '',
      maxPrice: 99999,
      sort: 'default',
      query: '',
      wishlistOnly: false
    },
    quiz: {
      skinType: 'مختلطة',
      skinConcern: 'dry',
      skinBudget: 1500,
      hairConcern: 'dry',
      hairBudget: 1200
    },
    activeModal: null,
    toastTimer: null
  };

  const dom = {};

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const SYN={'ارغان':'argan أرجان','ارجان':'argan أرجان','أرغان':'argan','سنتيلا':'centella','فيتامين سي':'vitamin c','نياسيناميد':'niacinamide','هيالورونيك':'hyaluronic','سيراميد':'ceramide','ريتينول':'retinol','كولاجين':'collagen','شامبو':'shampoo','بلسم':'conditioner','سيروم':'serum','كريم':'cream','غسول':'cleanser','صابون':'soap','صابونه':'soap','صن بلوك':'sunscreen','واقي شمس':'sunscreen','زيت':'oil','ماسك':'mask','قناع':'mask','حبوب':'acne zink tea tree','بثور':'acne zink tea tree','زنك':'zinc zink','بانثينول':'panthenol','باليا':'balea','احمرار':'redness zink panthenol','حلاقه':'shave shaving rasier razor','شيفنج':'shave shaving rasier razor','رغوه':'schaum foam','افوكادو':'avocado','مقشر':'peeling scrub','سكراب':'peeling scrub','تقشير':'peeling exfoliating','خوخ':'peach','واكس':'wax stick','ستيك':'wax stick','بيبي هير':'wax stick sleek','هيشان':'frizz wax repair haarmilch keratin bukle','تصفيف':'styling wax kamm bukle','تجاعيد':'q10 anti-falten retinol retinal collagen','شيخوخه':'q10 retinol collagen','اوميجا':'q10','كيو10':'q10','برايمر':'q10','دوالي':'venen','ساقين':'venen','اورده':'venen','ميفوليس':'mivolis','كستناء':'venen','اوكالبتوس':'venen','تشققات':'panthenol urea heel','اكواع':'panthenol urea','ركب':'panthenol urea','سودو':'zinksalbe','صودو':'zinksalbe','تسلخات':'zinksalbe panthenol','حفاضات':'zinksalbe','حكه':'zinksalbe','كافيين':'coffein caffeine','ايسانا':'isana','انبات':'coffein anagain tonikum kesh','تكثيف':'coffein anagain tonikum','تونيك':'tonikum tonic','تونك':'tonikum tonic','تونر':'tonic tonik','شجره الشاي':'tea tree','بروكسين':'procsin','هير ميلك':'haarmilch','ميلك':'haarmilch milk','تشابك':'haarmilch leave-in','ليف ان':'leave-in haarmilch bukle','حراره':'haarmilch keratin','سشوار':'haarmilch keratin','بيبي ليس':'haarmilch','ليلي':'night retinal wrapping','سكوالان':'squalane night','لافندر':'night perfume','كيراتين':'keratin','كرياتين':'keratin','بي بيوتي':'bee beauty','تقصف':'keratin repair haarmilch','ديرمابلانينج':'dermaplaning','ديرما':'dermaplaning','شفرات':'razor dermaplaning','شفره':'razor dermaplaning','فلامنجو':'dermaplaning razor','شعر الوجه':'dermaplaning','كافيار':'caviar','كفيار':'caviar','طين':'clay','رؤوس سوداء':'caviar charcoal tea tree','مسام':'caviar charcoal sebum tea tree','عطر':'perfume عطور','برفان':'perfume عطور','مخمريه':'hair perfume','ميست':'hair perfume peeling mist','هير ميست':'hair perfume','معطر':'hair perfume','لوريال':'loreal retouch','شيب':'retouch صبغه','جذور':'retouch','صبغه':'retouch godrej henna','سبراي':'retouch spray','كيرلي':'bukle curls','مموج':'bukle curls','تموجات':'bukle curls','كريم شعر':'bukle haarmilch leave-in','رابنج':'wrapping','غلاف':'wrapping','كوبر':'copper','جلاس سكين':'wrapping glow','تصبغات':'bright','قشره':'dandruff','تساقط':'fall coffein kesh'};function expandQ(q){let out=q;for(const k in SYN)if(q.includes(k))out+=' '+SYN[k];return out}
  function normalizeText(text) {
    return String(text ?? '')
      .toLowerCase()
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
      .trim();
  }

  function formatMoney(amount) {
    return `${Number(amount).toLocaleString('en-US')} ج.م`;
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2600);
  }

  function lockBody(locked) {
    document.body.classList.toggle('scroll-locked', locked);
  }

  function isAnyOverlayOpen() {
    return (
      dom.sideMenu.classList.contains('open') ||
      dom.cartDrawer.classList.contains('open') ||
      dom.modalBackdrop.classList.contains('open')
    );
  }

  function syncOverlayLock() {
    const drawerOpen = dom.sideMenu.classList.contains('open') || dom.cartDrawer.classList.contains('open');
    dom.overlay.classList.toggle('open', drawerOpen);
    dom.overlay.setAttribute('aria-hidden', String(!drawerOpen));
    lockBody(isAnyOverlayOpen());
  }

  /* ========================================================================
     Initialization & Data Fetching
     ======================================================================== */

  function cacheDom() {
    dom.siteHeader = document.getElementById('siteHeader');
    dom.menuBtn = document.getElementById('menuBtn');
    dom.closeMenuBtn = document.getElementById('closeMenuBtn');
    dom.sideMenu = document.getElementById('sideMenu');
    dom.brandHome = document.getElementById('brandHome');
    dom.focusSearchBtn = document.getElementById('focusSearchBtn');
    dom.wishlistFilterBtn = document.getElementById('wishlistFilterBtn');
    dom.wishCount = document.getElementById('wishCount');
    dom.cartBtn = document.getElementById('cartBtn');
    dom.cartCount = document.getElementById('cartCount');
    dom.cartDrawer = document.getElementById('cartDrawer');
    dom.closeCartBtn = document.getElementById('closeCartBtn');
    dom.clearCartBtn = document.getElementById('clearCartBtn');
    dom.shipBar = document.getElementById('shipBar');
    dom.cartLines = document.getElementById('cartLines');
    dom.cartSummary = document.getElementById('cartSummary');
    dom.checkoutSection = document.getElementById('checkoutSection');
    dom.checkoutForm = document.getElementById('checkoutForm');
    dom.custName = document.getElementById('custName');
    dom.custPhone = document.getElementById('custPhone');
    dom.custAddress = document.getElementById('custAddress');
    dom.payMethod = document.getElementById('payMethod');
    dom.orderNote = document.getElementById('orderNote');
    dom.fieldName = document.getElementById('fieldName');
    dom.fieldPhone = document.getElementById('fieldPhone');
    dom.fieldAddress = document.getElementById('fieldAddress');
    dom.overlay = document.getElementById('overlay');
    dom.modalBackdrop = document.getElementById('modalBackdrop');
    dom.modalSheet = document.getElementById('modalSheet');
    dom.searchInput = document.getElementById('searchInput');
    dom.searchClearBtn = document.getElementById('searchClearBtn');
    dom.concernFilter = document.getElementById('concernFilter');
    dom.priceFilter = document.getElementById('priceFilter');
    dom.sortFilter = document.getElementById('sortFilter');
    dom.sectionChips = document.getElementById('sectionChips');
    dom.activeFiltersBar = document.getElementById('activeFiltersBar');
    dom.activeFiltersInfo = document.getElementById('activeFiltersInfo');
    dom.clearFiltersBtn = document.getElementById('clearFiltersBtn');
    dom.app = document.getElementById('app');
    dom.backTopBtn = document.getElementById('backTopBtn');
    dom.toast = document.getElementById('toast');
    dom.heroSkinQuizBtn = document.getElementById('heroSkinQuizBtn');
    dom.heroHairQuizBtn = document.getElementById('heroHairQuizBtn');
  }

  async function loadCatalog() {
    try {
      const [prodRes, secRes] = await Promise.all([
        fetch('products.json', { cache: 'no-cache' }),
        fetch('sections.json', { cache: 'no-cache' })
      ]);

      if (!prodRes.ok || !secRes.ok) {
        throw new Error('تعذر تحميل بيانات المنتجات');
      }

      const prodData = await prodRes.json();
      const secData = await secRes.json();

      const rawProducts = Array.isArray(prodData) ? prodData : (prodData.products || []);
      const rawSections = Array.isArray(secData) ? secData : (secData.sections || []);

      state.products = rawProducts.map((p, index) => {
        const price = Number(p.price) || 0;

        const enriched = {
          ...p,
          price,
          price_text: formatMoney(price),
          _index: index,
          _haystack: normalizeText(`${p.name} ${p.description} ${p.section} ${p.size || ''}`)
        };
        state.productMap.set(enriched.id, enriched);
        return enriched;
      });

      const sectionCounts = new Map();
      for (const p of state.products) {
        sectionCounts.set(p.section_id, (sectionCounts.get(p.section_id) || 0) + 1);
      }

      state.sections = rawSections
        .slice()
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map(s => {
          const item = {
            ...s,
            product_count: sectionCounts.get(s.section_id) ?? s.product_count ?? 0
          };
          state.sectionMap.set(item.section_id, item);
          return item;
        });

      // Prune stale IDs from persisted cart & wishlist
      let cartDirty = false;
      for (const id of Object.keys(state.cart)) {
        if (!state.productMap.has(id) || state.cart[id] <= 0) {
          delete state.cart[id];
          cartDirty = true;
        }
      }
      if (cartDirty) saveJson(CONFIG.storageCartKey, state.cart);

      const validWish = [...state.wishlist].filter(id => state.productMap.has(id));
      state.wishlist = new Set(validWish);
      saveJson(CONFIG.storageWishKey, validWish);

      restoreCustomerForm();
      renderSectionChips();
      renderCatalog();
      updateHeaderCounters();
      openDeepLinkedProduct();
    } catch (err) {
      dom.app.innerHTML = `
        <div class="empty-state">
          <h3>تعذر تحميل المنتجات حالياً</h3>
          <p>تأكد من اتصالك بالإنترنت وحاول مرة تانية.</p>
          <button type="button" class="btn btn-primary" data-action="retry-load">إعادة المحاولة</button>
        </div>
      `;
    }
  }

  function openDeepLinkedProduct() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('product');
    if (productId && state.productMap.has(productId)) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  /* ========================================================================
     Filtering, Sorting & Rendering
     ======================================================================== */

  function hasActiveFilters() {
    const f = state.filters;
    return Boolean(
      f.section !== 'all' ||
      f.quickGroup ||
      f.concern ||
      f.maxPrice < 99999 ||
      f.sort !== 'default' ||
      f.query ||
      f.wishlistOnly
    );
  }

  function getFilteredProducts() {
    const f = state.filters;
    const normQuery = normalizeText(expandQ(normalizeText(f.query)));
    const queryTerms = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];
    const concernRule = f.concern ? CONCERN_RULES[f.concern] : null;
    const groupRule = f.quickGroup ? QUICK_GROUPS[f.quickGroup] : null;

    const list = state.products.filter(p => {
      if (p.price > f.maxPrice) return false;
      if (f.wishlistOnly && !state.wishlist.has(p.id)) return false;
      if (f.section !== 'all' && p.section_id !== f.section) return false;
      if (groupRule && !groupRule.sections.includes(p.section_id)) return false;

      if (concernRule) {
        if (concernRule.sections.length && !concernRule.sections.includes(p.section_id)) {
          return false;
        }
        if (concernRule.keywords.length) {
          const matched = concernRule.keywords.some(k => p._haystack.includes(normalizeText(k)));
          if (!matched) return false;
        }
      }

      if (queryTerms.length) {
        const matchedAll = queryTerms.some(term => p._haystack.includes(term));
        if (!matchedAll) return false;
      }

      return true;
    });

    if (f.sort === 'price_asc') {
      list.sort((a, b) => a.price - b.price || a._index - b._index);
    } else if (f.sort === 'price_desc') {
      list.sort((a, b) => b.price - a.price || a._index - b._index);
    }

    return list;
  }

  function renderSectionChips() {
    const f = state.filters;
    const allActive = f.section === 'all' && !f.quickGroup && !f.wishlistOnly;

    const chipsHtml = [
      `<button type="button" class="chip ${allActive ? 'active' : ''}" role="tab" aria-selected="${allActive}" data-action="set-section" data-section="all">
        كل المنتجات <span class="chip-count">(${state.products.length})</span>
      </button>`
    ];

    for (const s of state.sections) {
      if (!s.product_count) continue;
      const isActive = f.section === s.section_id && !f.wishlistOnly;
      chipsHtml.push(
        `<button type="button" class="chip ${isActive ? 'active' : ''}" role="tab" aria-selected="${isActive}" data-action="set-section" data-section="${escapeHtml(s.section_id)}">
          ${escapeHtml(s.label)} <span class="chip-count">(${s.product_count})</span>
        </button>`
      );
    }

    dom.sectionChips.innerHTML = chipsHtml.join('');
  }

  function renderActiveFiltersBar(resultCount) {
    const f = state.filters;
    const active = hasActiveFilters();
    dom.activeFiltersBar.classList.toggle('visible', active);
    if (!active) return;

    const tags = [];
    if (f.wishlistOnly) tags.push('❤️ المفضلة');
    if (f.quickGroup && QUICK_GROUPS[f.quickGroup]) tags.push(QUICK_GROUPS[f.quickGroup].label);
    if (f.section !== 'all' && state.sectionMap.has(f.section)) tags.push(state.sectionMap.get(f.section).label);
    if (f.concern && CONCERN_RULES[f.concern]) tags.push(CONCERN_RULES[f.concern].label);
    if (f.maxPrice < 99999) tags.push(`حتى ${formatMoney(f.maxPrice)}`);
    if (f.query) tags.push(`بحث: "${f.query}"`);
    if (f.sort === 'price_asc') tags.push('الأقل سعراً');
    if (f.sort === 'price_desc') tags.push('الأعلى سعراً');

    dom.activeFiltersInfo.innerHTML = `
      <span>النتائج: <strong>${resultCount}</strong> منتج</span>
      ${tags.map(t => `<span class="filter-tag">${escapeHtml(t)}</span>`).join('')}
    `;
  }

  function renderProductCard(p, eager = false) {
    const qty = state.cart[p.id] || 0;
    const isSaved = state.wishlist.has(p.id);
    const loadingAttr = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';

    const actionHtml = qty > 0
      ? `<div class="card-stepper" aria-label="التحكم في الكمية">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty} في السلة</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>`
      : `<button type="button" class="add-btn" data-action="cart-add" data-id="${escapeHtml(p.id)}">
          <span>ضيف للسلة</span>
          <span aria-hidden="true">+</span>
        </button>`;

    return `
      <article class="card" data-product-id="${escapeHtml(p.id)}">
        <div class="card-media" data-action="open-product" data-id="${escapeHtml(p.id)}">
          
          <button type="button" class="wish-btn ${isSaved ? 'saved' : ''}" data-action="toggle-wish" data-id="${escapeHtml(p.id)}" aria-label="${isSaved ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}" aria-pressed="${isSaved}">
            <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
            </svg>
          </button>
          <img ${loadingAttr} src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="300" height="300">
        </div>

        <div class="card-body">
          <div class="card-meta">
            <span>${escapeHtml(p.section)}</span>
            ${p.size ? `<span>${escapeHtml(p.size)}</span>` : ''}
          </div>
          <h3 class="card-title" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <div class="price-row">
            <span class="price">${escapeHtml(p.price_text)}</span>
            
          </div>
          <div class="card-action">${actionHtml}</div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    const filteredMode = hasActiveFilters();
    renderActiveFiltersBar(list.length);

    if (!list.length) {
      const emptyMsg = state.filters.wishlistOnly
        ? 'لسه محفظتش منتجات في المفضلة. اضغط على القلب في أي منتج عشان ترجعله بسهولة.'
        : 'مفيش منتجات مطابقة للفلاتر الحالية. جرّب تغيّر كلمة البحث أو تمسح الفلاتر.';
      dom.app.innerHTML = `
        <div class="empty-state">
          <h3>مفيش نتائج مطابقة</h3>
          <p>${emptyMsg}</p>
          <button type="button" class="btn btn-primary" data-action="clear-filters">عرض كل المنتجات</button>
        </div>
      `;
      return;
    }

    if (filteredMode) {
      dom.app.innerHTML = `
        <div class="catalog-section" style="margin-top:16px">
          <div class="grid">
            ${list.map((p, idx) => renderProductCard(p, idx < 6)).join('')}
          </div>
        </div>
      `;
      return;
    }

    let renderedCount = 0;
    const html = state.sections.map(sec => {
      const items = list.filter(p => p.section_id === sec.section_id);
      if (!items.length) return '';
      const cardsHtml = items.map(p => {
        const card = renderProductCard(p, renderedCount < 6);
        renderedCount++;
        return card;
      }).join('');

      return `
        <section class="catalog-section" id="sec-${escapeHtml(sec.section_id)}">
          <div class="section-header">
            <h2 class="section-title">
              ${escapeHtml(sec.label)}
              <span class="section-badge">${items.length}</span>
            </h2>
            <button type="button" class="section-view-all" data-action="set-section" data-section="${escapeHtml(sec.section_id)}">
              عرض القسم فقط ←
            </button>
          </div>
          <div class="grid">${cardsHtml}</div>
        </section>
      `;
    }).join('');

    dom.app.innerHTML = html;
  }

  function refreshCardState(productId) {
    const card = dom.app.querySelector(`.card[data-product-id="${CSS.escape(productId)}"]`);
    if (!card) return;
    const p = state.productMap.get(productId);
    if (!p) return;

    const actionSlot = card.querySelector('.card-action');
    const qty = state.cart[productId] || 0;
    if (actionSlot) {
      actionSlot.innerHTML = qty > 0
        ? `<div class="card-stepper" aria-label="التحكم في الكمية">
            <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
            <span>${qty} في السلة</span>
            <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
          </div>`
        : `<button type="button" class="add-btn" data-action="cart-add" data-id="${escapeHtml(p.id)}">
            <span>ضيف للسلة</span>
            <span aria-hidden="true">+</span>
          </button>`;
    }

    const wishBtn = card.querySelector('.wish-btn');
    const isSaved = state.wishlist.has(productId);
    if (wishBtn) {
      wishBtn.classList.toggle('saved', isSaved);
      wishBtn.setAttribute('aria-pressed', String(isSaved));
      wishBtn.setAttribute('aria-label', isSaved ? 'إزالة من المفضلة' : 'حفظ في المفضلة');
      const svg = wishBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    }
  }

  /* ========================================================================
     Cart & Wishlist Operations
     ======================================================================== */

  function updateHeaderCounters() {
    const totalQty = Object.values(state.cart).reduce((sum, n) => sum + n, 0);
    dom.cartCount.textContent = String(totalQty);

    const wishTotal = state.wishlist.size;
    dom.wishCount.textContent = String(wishTotal);
    dom.wishCount.dataset.empty = String(wishTotal === 0);
    dom.wishlistFilterBtn.classList.toggle('active', state.filters.wishlistOnly);
    dom.wishlistFilterBtn.setAttribute('aria-pressed', String(state.filters.wishlistOnly));
  }

  function updateCart(productId, delta, { silent = false } = {}) {
    const p = state.productMap.get(productId);
    if (!p) return;

    const next = (state.cart[productId] || 0) + delta;
    if (next <= 0) {
      delete state.cart[productId];
      if (!silent) showToast(`تم حذف ${p.name.split(/[،,]/)[0]} من السلة`);
    } else {
      state.cart[productId] = next;
      if (!silent && delta > 0) showToast(`تمت الإضافة للسلة ✓`);
    }

    saveJson(CONFIG.storageCartKey, state.cart);
    updateHeaderCounters();
    refreshCardState(productId);

    if (dom.cartDrawer.classList.contains('open')) {
      renderCartDrawer();
    }
    if (state.activeModal?.type === 'product' && state.activeModal.id === productId) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  function addBatchToCart(ids) {
    let added = 0;
    for (const id of ids) {
      if (state.productMap.has(id)) {
        state.cart[id] = (state.cart[id] || 0) + 1;
        refreshCardState(id);
        added++;
      }
    }
    if (added > 0) {
      saveJson(CONFIG.storageCartKey, state.cart);
      updateHeaderCounters();
      showToast(`تمت إضافة ${added} منتجات للروتين في السلة ✓`);
    }
  }

  function toggleWishlist(productId) {
    const p = state.productMap.get(productId);
    if (!p) return;

    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      showToast('تمت الإزالة من المفضلة');
    } else {
      state.wishlist.add(productId);
      showToast('تم الحفظ في المفضلة ❤️');
    }

    saveJson(CONFIG.storageWishKey, [...state.wishlist]);
    updateHeaderCounters();

    if (state.filters.wishlistOnly) {
      renderCatalog();
    } else {
      refreshCardState(productId);
    }

    if (state.activeModal?.type === 'product' && state.activeModal.id === productId) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  function getCartItems() {
    return Object.entries(state.cart)
      .map(([id, qty]) => ({ product: state.productMap.get(id), qty }))
      .filter(entry => entry.product && entry.qty > 0);
  }

  function renderCartDrawer() {
    const items = getCartItems();
    const hasItems = items.length > 0;
    dom.clearCartBtn.style.display = hasItems ? 'inline-block' : 'none';
    dom.checkoutSection.style.display = hasItems ? 'block' : 'none';

    if (!hasItems) {
      dom.shipBar.innerHTML = '';
      dom.cartSummary.innerHTML = '';
      dom.cartLines.innerHTML = `
        <div class="empty-state" style="padding:36px 16px;margin:8px 0">
          <h3>سلتك فاضية حالياً</h3>
          <p>تصفّح المنتجات أو جرّب اختبار البشرة والشعر لترشيح روتين مناسب ليك.</p>
          <button type="button" class="btn btn-primary" data-action="close-cart">تصفّح المنتجات</button>
        </div>
      `;
      return;
    }

    const subtotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
    const isFreeShipping = subtotal >= CONFIG.freeShippingThreshold;
    const shipping = isFreeShipping ? 0 : CONFIG.shippingFee;
    const remaining = Math.max(0, CONFIG.freeShippingThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / CONFIG.freeShippingThreshold) * 100));

    dom.shipBar.innerHTML = `
      <div class="ship-progress ${isFreeShipping ? 'free' : ''}">
        <strong>${isFreeShipping ? '🎉 مبروك! حصلت على شحن مجاني' : `فاضلك ${formatMoney(remaining)} وتاخد شحن مجاني 🚚`}</strong>
        <div class="ship-track"><div class="ship-fill" style="width:${pct}%"></div></div>
      </div>
    `;

    dom.cartLines.innerHTML = items.map(({ product: p, qty }) => `
      <div class="cart-line">
        <img class="cart-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="58" height="58">
        <div>
          <div class="cart-line-title">${escapeHtml(p.name)}</div>
          <div class="cart-line-price">${formatMoney(p.price)} × ${qty} = <strong>${formatMoney(p.price * qty)}</strong></div>
        </div>
        <div class="cart-qty">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty}</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
    `).join('');

    dom.cartSummary.innerHTML = `
      <div class="cart-summary">
        <div class="summary-row">
          <span>الإجمالي قبل الشحن</span>
          <strong>${formatMoney(subtotal)}</strong>
        </div>
        <div class="summary-row">
          <span>الشحن (جميع المحافظات)</span>
          <strong>${isFreeShipping ? 'مجاني' : formatMoney(shipping)}</strong>
        </div>
        <div class="summary-row grand">
          <span>الإجمالي النهائي</span>
          <span>${formatMoney(subtotal + shipping)}</span>
        </div>
      </div>
    `;
  }

  function restoreCustomerForm() {
    const saved = loadJson(CONFIG.storageCustomerKey, null);
    if (!saved) return;
    if (saved.name) dom.custName.value = saved.name;
    if (saved.phone) dom.custPhone.value = saved.phone;
    if (saved.address) dom.custAddress.value = saved.address;
    if (saved.payMethod) dom.payMethod.value = saved.payMethod;
  }

  function persistCustomerForm() {
    saveJson(CONFIG.storageCustomerKey, {
      name: dom.custName.value.trim(),
      phone: dom.custPhone.value.trim(),
      address: dom.custAddress.value.trim(),
      payMethod: dom.payMethod.value
    });
  }

  function validateCheckoutForm() {
    const name = dom.custName.value.trim();
    const rawPhone = normalizeText(dom.custPhone.value).replace(/[\s\-()]/g, '');
    const address = dom.custAddress.value.trim();

    const nameValid = name.length >= 2;
    const phoneValid = /^(\+?20)?0?1[0125]\d{8}$/.test(rawPhone);
    const addressValid = address.length >= 6;

    dom.fieldName.classList.toggle('invalid', !nameValid);
    dom.fieldPhone.classList.toggle('invalid', !phoneValid);
    dom.fieldAddress.classList.toggle('invalid', !addressValid);
    dom.custName.setAttribute('aria-invalid', String(!nameValid));
    dom.custPhone.setAttribute('aria-invalid', String(!phoneValid));
    dom.custAddress.setAttribute('aria-invalid', String(!addressValid));

    if (!nameValid) { dom.custName.focus(); return false; }
    if (!phoneValid) { dom.custPhone.focus(); return false; }
    if (!addressValid) { dom.custAddress.focus(); return false; }

    return true;
  }

  function submitWhatsAppOrder(event) {
    event.preventDefault();
    const items = getCartItems();
    if (!items.length) {
      showToast('السلة فاضية حالياً');
      return;
    }

    if (!validateCheckoutForm()) {
      showToast('يرجى استكمال بيانات التوصيل المطلوبة');
      return;
    }

    persistCustomerForm();

    const subtotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
    const isFree = subtotal >= CONFIG.freeShippingThreshold;
    const shipping = isFree ? 0 : CONFIG.shippingFee;

    const lines = [
      'طلب جديد من متجر Kutila 🛍️',
      '',
      ...items.map(({ product: p, qty }) => `• ${p.name} × ${qty} = ${formatMoney(p.price * qty)}`),
      '',
      `الإجمالي قبل الشحن: ${formatMoney(subtotal)}`,
      `الشحن: ${isFree ? 'مجاني' : formatMoney(shipping)}`,
      `الإجمالي النهائي: ${formatMoney(subtotal + shipping)}`,
      '',
      `الاسم: ${dom.custName.value.trim()}`,
      `الهاتف: ${dom.custPhone.value.trim()}`,
      `العنوان: ${dom.custAddress.value.trim()}`,
      `طريقة الدفع: ${dom.payMethod.value}`
    ];

    const note = dom.orderNote.value.trim();
    if (note) lines.push(`ملحوظة: ${note}`);

    const url = `https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  /* ========================================================================
     Drawers & Modals
     ======================================================================== */

  function openMenu() {
    closeCart();
    dom.sideMenu.classList.add('open');
    dom.sideMenu.setAttribute('aria-hidden', 'false');
    dom.menuBtn.setAttribute('aria-expanded', 'true');
    syncOverlayLock();
  }

  function closeMenu() {
    dom.sideMenu.classList.remove('open');
    dom.sideMenu.setAttribute('aria-hidden', 'true');
    dom.menuBtn.setAttribute('aria-expanded', 'false');
    syncOverlayLock();
  }

  function openCart() {
    closeMenu();
    closeModal();
    renderCartDrawer();
    dom.cartDrawer.classList.add('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    syncOverlayLock();
  }

  function closeCart() {
    dom.cartDrawer.classList.remove('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    syncOverlayLock();
  }

  function showModal(html, { narrow = false, modalState = null } = {}) {
    closeMenu();
    state.activeModal = modalState;
    dom.modalSheet.classList.toggle('narrow', narrow);
    dom.modalSheet.innerHTML = `
      <button type="button" class="close-btn modal-close" data-action="close-modal" aria-label="إغلاق النافذة">×</button>
      ${html}
    `;
    dom.modalBackdrop.classList.add('open');
    dom.modalBackdrop.setAttribute('aria-hidden', 'false');
    dom.modalSheet.scrollTop = 0;
    syncOverlayLock();
  }

  function closeModal() {
    if (!dom.modalBackdrop.classList.contains('open')) return;
    dom.modalBackdrop.classList.remove('open');
    dom.modalBackdrop.setAttribute('aria-hidden', 'true');
    if (state.activeModal?.type === 'product') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('product')) {
        url.searchParams.delete('product');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    }
    state.activeModal = null;
    syncOverlayLock();
  }

  const PAIRING_MAP = {
    cleansers: ['serums', 'skincreams', 'sunscreen'],
    serums: ['cleansers', 'skincreams', 'sunscreen'],
    skincreams: ['cleansers', 'serums', 'sunscreen'],
    sunscreen: ['cleansers', 'serums', 'skincreams'],
    masks: ['cleansers', 'serums', 'skincreams'],
    shampoos: ['hairmasks', 'hairserums', 'hairoils'],
    hairoils: ['shampoos', 'hairserums', 'tonics'],
    hairserums: ['shampoos', 'hairmasks', 'hairstyling'],
    hairmasks: ['shampoos', 'hairserums', 'hairoils'],
    tonics: ['shampoos', 'hairoils', 'hairserums'],
    hairdyes: ['hairmasks', 'hairoils', 'hairserums'],
    hairstyling: ['hairserums', 'shampoos', 'hairoils'],
    bodyscrubs: ['bodycreams', 'bodyoils', 'deodorant'],
    bodycreams: ['bodyscrubs', 'bodyoils', 'perfumes'],
    bodyoils: ['bodyscrubs', 'bodycreams', 'perfumes'],
    deodorant: ['bodyscrubs', 'bodycreams', 'perfumes'],
    perfumes: ['bodycreams', 'bodyoils', 'deodorant'],
    shaving: ['bodycreams', 'bodyscrubs', 'bodyoils'],
    footcreams: ['footmasks', 'foottools', 'socks'],
    footmasks: ['footcreams', 'foottools', 'socks'],
    foottools: ['footcreams', 'footmasks', 'socks'],
    socks: ['footcreams', 'footmasks', 'foottools'],
    handcreams: ['footcreams', 'bodycreams', 'skincreams'],
    makeup: ['cleansers', 'sunscreen', 'serums'],
    supplements: ['serums', 'skincreams', 'hairserums'],
    oralcare: ['deodorant', 'perfumes', 'handcreams'],
    health: ['footcreams', 'skincreams', 'supplements'],
    beverages: ['supplements', 'handcreams', 'masks']
  };

  const CURATED_COMPANIONS = {
    'balea-rasier-schaum-avocado': ['soft-touch-razor', 'balea-aftershave', 'balea-sweet-peach-duschpeeling'],
    'soft-touch-razor': ['balea-rasier-schaum-avocado', 'balea-aftershave', 'balea-sweet-peach-duschpeeling'],
    'balea-aftershave': ['balea-rasier-schaum-avocado', 'soft-touch-razor', 'balea-sweet-peach-duschpeeling'],
    'mivolis-venen-gel': ['balea-urea-fusscreme-10', 'socks-cotton', 'mivolis-panthenol-7'],
    'isana-night-beauty-repair-serum': ['skin1004-centella-cleansing-oil', 'dralthea-345-relief', 'isana-night-beauty-handcreme'],
    'isana-tonikum-coffein': ['kesh-king-anti-hairfall-200', 'kesh-king-gold-100', 'balea-feuchtigkeit-haarmilch'],
    'balea-feuchtigkeit-haarmilch': ['balea-oil-repair-shampoo', 'balea-oil-repair-haarmaske', 'ebelin-stylingkamm'],
    'balea-wax-styling-stick': ['ebelin-stylingkamm', 'balea-feuchtigkeit-haarmilch', 'livon-serum'],
    'balea-zink-creme': ['skin1004-centella-cleansing-oil', 'axisy-made-for-me-essence', 'farmstay-uv-defence-sun-cream'],
    'biodegradable-dermaplaning-razor': ['skin1004-centella-cleansing-oil', 'dralthea-345-relief', 'farmstay-uv-defence-sun-cream'],
    'bee-beauty-hair-perfume-purple': ['balea-feuchtigkeit-haarmilch', 'bee-beauty-keratin-hair-oil', 'balea-wax-styling-stick'],
    'bee-beauty-hair-perfume-pink': ['balea-feuchtigkeit-haarmilch', 'bee-beauty-keratin-hair-oil', 'balea-wax-styling-stick'],
    'bee-beauty-bukle-curl-cream': ['revive-aloe-170', 'balea-oil-repair-haarmaske', 'ebelin-stylingkamm'],
    'procsin-tea-tree-tonic': ['bee-beauty-clay-soap', 'balea-zink-creme', 'farmstay-uv-defence-sun-cream'],
    'copper-co-collagen-night-wrapping-mask': ['dearboo-vitac-cleansing-oil', 'isana-night-beauty-repair-serum', 'dralthea-345-relief']
  };

  const AFFINITY_CLUSTERS = [
    ['centella', 'cica', 'panthenol', 'zink', 'zinc', 'sebum', 'relief', 'tea tree', 'حبوب', 'احمرار', 'مهدئ', 'حساس'],
    ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'radiat', 'glow', 'فيتامين سي', 'اشراق', 'تفتيح'],
    ['retinal', 'retinol', 'q10', 'collagen', 'nad', 'spicule', 'تجاعيد', 'شد'],
    ['hyaluronic', 'ceramide', 'milk', 'snail', 'aloe', 'urea', 'ترطيب', 'جفاف'],
    ['kesh', 'coffein', 'caffeine', 'anagain', 'onion', 'bhringaraj', 'تساقط', 'انبات'],
    ['oil repair', 'argan', 'keratin', 'frizz', 'haarmilch', 'leave-in', 'هيشان', 'تلف'],
    ['ketoconazole', 'dancel', 'قشره', 'فروه']
  ];

  function getComplementaryProducts(p) {
    const picked = [];
    const usedIds = new Set([p.id]);

    const addIfValid = item => {
      if (item && !usedIds.has(item.id) && picked.length < 3) {
        picked.push(item);
        usedIds.add(item.id);
      }
    };

    const curated = CURATED_COMPANIONS[p.id];
    if (curated) {
      for (const cid of curated) addIfValid(state.productMap.get(cid));
    }

    if (picked.length >= 3) return picked;

    const targetSections = (p.id === 'tenzero-cica-tonic' || p.id === 'procsin-tea-tree-tonic')
      ? ['cleansers', 'serums', 'skincreams']
      : (PAIRING_MAP[p.section_id] || ['cleansers', 'serums', 'skincreams']);

    const productBrand = normalizeText(p.name).split(/\s+/)[0] || '';
    const activeClusters = AFFINITY_CLUSTERS.filter(cluster =>
      cluster.some(kw => p._haystack.includes(normalizeText(kw)))
    );

    const scoreCandidate = (cand, targetSec) => {
      let score = 0;
      // Avoid cross-contaminating facial tonic into hair routines and vice versa
      if (targetSec === 'tonics' && (cand.id === 'tenzero-cica-tonic' || cand.id === 'procsin-tea-tree-tonic')) score -= 20;
      if (targetSec === 'shampoos' && /leave-in|leave in/.test(cand._haystack)) score -= 5;
      if (targetSec === 'bodycreams' && cand.id === 'balea-aftershave' && p.section_id !== 'shaving') score -= 6;
      if (p.section_id === 'makeup' && targetSec === 'cleansers' && /cleansing oil|زيت تنظيف|غسول زيتي/.test(cand._haystack)) score += 8;
      if (p.section_id === 'makeup' && targetSec === 'serums' && /q10|برايمر/.test(cand._haystack)) score += 6;
      if (p.section_id === 'sunscreen' && targetSec === 'cleansers' && /cleansing oil|زيت تنظيف|غسول زيتي/.test(cand._haystack)) score += 8;

      if (productBrand.length > 2 && normalizeText(cand.name).startsWith(productBrand)) {
        score += 2;
      }

      for (const cluster of activeClusters) {
        if (cluster.some(kw => cand._haystack.includes(normalizeText(kw)))) {
          score += 3;
        }
      }

      // Slight preference for balanced price proximity
      const priceDiff = Math.abs(cand.price - p.price);
      if (priceDiff <= 300) score += 1;

      return score;
    };

    for (const secId of targetSections) {
      if (picked.length >= 3) break;
      const candidates = state.products
        .filter(x => x.section_id === secId && !usedIds.has(x.id))
        .map(x => ({ x, score: scoreCandidate(x, secId) }))
        .sort((a, b) => b.score - a.score || a.x._index - b.x._index);

      if (candidates.length) {
        addIfValid(candidates[0].x);
      }
    }

    return picked;
  }

  function openProductModal(productId, { pushUrl = true } = {}) {
    const p = state.productMap.get(productId);
    if (!p) return;

    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('product', p.id);
      window.history.replaceState({}, '', url.pathname + '?' + url.searchParams.toString());
    }

    const qty = state.cart[p.id] || 0;
    const isSaved = state.wishlist.has(p.id);
    const related = getComplementaryProducts(p);
    const gallery = Array.isArray(p.gallery) && p.gallery.length > 1 ? p.gallery : [p.image];

    const waAskUrl = `https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(`أهلاً، عندي استفسار بخصوص منتج من متجر Kutila:\n${p.name}`)}`;

    const primaryAction = qty > 0
      ? `<div class="card-stepper" style="flex:1 1 160px;height:44px">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty} في السلة</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>`
      : `<button type="button" class="btn btn-primary" data-action="cart-add" data-id="${escapeHtml(p.id)}">ضيف للسلة +</button>`;

    const html = `
      <div class="product-detail-layout">
        <div class="product-detail-media">
          <div class="product-detail-stage">
            <img id="detailMainImg" src="${escapeHtml(gallery[0])}" alt="${escapeHtml(p.name)}">
          </div>
          ${gallery.length > 1 ? `
            <div class="detail-thumbs" aria-label="صور إضافية للمنتج">
              ${gallery.map((src, idx) => `
                <button type="button" class="detail-thumb ${idx === 0 ? 'active' : ''}" data-action="switch-gallery" data-src="${escapeHtml(src)}" aria-label="عرض صورة ${idx + 1}">
                  <img src="${escapeHtml(src)}" alt="">
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="product-detail-info">
          <div class="product-badges">
            <span class="pill-badge">${escapeHtml(p.section)}</span>
            ${p.size ? `<span class="pill-badge">${escapeHtml(p.size)}</span>` : ''}
          </div>

          <h2>${escapeHtml(p.name)}</h2>

          <div class="product-detail-price">
            <span class="price">${escapeHtml(p.price_text)}</span>
          </div>

          <p class="product-desc">${escapeHtml(p.description)}</p>

          <div class="usage-box">
            <strong>طريقة الاستخدام ونصيحة الأمان</strong>
            ${p.usage ? escapeHtml(p.usage) : 'اتبع التعليمات المكتوبة على العبوة، وجرّب كمية صغيرة الأول لو بشرتك حساسة. لو حصل تهيج وقف الاستخدام واسألنا على واتساب.'}
          </div>

          <div class="detail-actions">
            ${primaryAction}
            <a class="btn btn-whatsapp" href="${escapeHtml(waAskUrl)}" target="_blank" rel="noopener">اسأل على واتساب</a>
          </div>

          <div class="detail-actions" style="margin-bottom:0">
            <button type="button" class="btn btn-secondary" data-action="toggle-wish" data-id="${escapeHtml(p.id)}">
              ${isSaved ? '❤️ محفوظ في المفضلة' : '🤍 حفظ في المفضلة'}
            </button>
            <button type="button" class="btn btn-ghost" data-action="copy-link" data-id="${escapeHtml(p.id)}">
              نسخ رابط المنتج
            </button>
          </div>
        </div>
      </div>

      ${related.length ? `
        <div class="related-block">
          <h3>بيليق معاه (يكمّل روتينك)</h3>
          <div class="related-list">
            ${related.map(x => `
              <div class="related-item">
                <img src="${escapeHtml(x.image)}" alt="${escapeHtml(x.name)}" data-action="open-product" data-id="${escapeHtml(x.id)}">
                <div class="related-item-info">
                  <div class="routine-step-label">${escapeHtml(x.section)}</div>
                  <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(x.id)}">${escapeHtml(x.name)}</div>
                  <div class="related-item-price">${escapeHtml(x.price_text)}</div>
                </div>
                <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(x.id)}">ضيف</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    showModal(html, { narrow: false, modalState: { type: 'product', id: p.id } });
  }

  /* ========================================================================
     Smart Skin & Hair Routine Builders + Guides
     ======================================================================== */

  function buildSkinRoutine(skinType, concern, budget) {
    const skinKeywords = {
      'دهنية': ['oil-free', 'sebum', 'foam', 'lemon', 'calamansi', 'centella', 'light', 'فوم', 'دهني', 'خفيف', 'سنتيلا', 'مسام'],
      'جافة': ['hyaluronic', 'ceramide', 'cream', 'milk', 'panthenol', 'collagen', 'oil', 'هيالورونيك', 'ترطيب', 'جاف', 'كولاجين', 'بانثينول'],
      'مختلطة': ['centella', 'niacinamide', 'vitamin c', 'hyaluronic', 'relief', 'سنتيلا', 'نياسيناميد', 'توازن', 'كل انواع'],
      'حساسة': ['centella', 'cica', 'panthenol', 'relief', 'aloe', 'soothing', 'sensitiv', 'سنتيلا', 'مهدئ', 'بانثينول', 'صبار', 'لطيف', 'حساس']
    }[skinType] || [];

    const concernKeywords = {
      acne: ['centella', 'sebum', 'panthenol', 'charcoal', 'relief', 'foam', 'حبوب', 'شوائب', 'فحم', 'مهدئ', 'مسام'],
      dry: ['hyaluronic', 'ceramide', 'panthenol', 'milk', 'snail', 'aloe', 'collagen', 'ترطيب', 'مرطب', 'جفاف', 'حلزون'],
      dark: ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'radiat', 'glow', 'فيتامين سي', 'اشراق', 'تفتيح', 'نضاره'],
      aging: ['retinal', 'retinol', 'collagen', 'nad', 'spicule', 'q10', 'eye', 'ريتينول', 'ريتينال', 'كولاجين', 'تجاعيد', 'شد']
    }[concern] || [];

    const stepsSpec = [
      { label: 'الخطوة 1 · التنظيف', sections: ['cleansers'] },
      { label: 'الخطوة 2 · العلاج والسيروم', sections: ['serums'] },
      { label: 'الخطوة 3 · الترطيب والتقوية', sections: ['skincreams'] },
      { label: 'الخطوة 4 · عناية إضافية / حماية', sections: ['sunscreen'] }
    ];

    const scoreProduct = p => {
      let score = 0;
      for (const k of concernKeywords) {
        if (p._haystack.includes(normalizeText(k))) score += 3;
      }
      for (const k of skinKeywords) {
        if (p._haystack.includes(normalizeText(k))) score += 2;
      }
      return score;
    };

    const chosen = [];
    let runningTotal = 0;

    for (const step of stepsSpec) {
      const candidates = state.products
        .filter(p => step.sections.includes(p.section_id) && !(skinType==='حساسة' && /lemon|calamansi|retinal|retinol/.test(p._haystack)))
        .map(p => ({ p, score: scoreProduct(p) }))
        .sort((a, b) => b.score - a.score || a.p.price - b.p.price);

      const pick = candidates.find(c => runningTotal + c.p.price <= budget);
      if (pick) {
        chosen.push({ step: step.label, product: pick.p });
        runningTotal += pick.p.price;
      }
    }

    if (!chosen.length) {
      const fallback = state.products
        .filter(p => ['cleansers', 'serums', 'skincreams', 'masks'].includes(p.section_id))
        .sort((a, b) => a.price - b.price)
        .slice(0, 3);
      for (const p of fallback) {
        chosen.push({ step: p.section, product: p });
      }
    }

    return chosen;
  }

  function buildHairRoutine(concern, budget) {
    const concernKeywords = {
      dry: ['oil repair', 'argan', 'keratin', 'mask', 'frizz', 'aloe', 'coconut', 'leave-in', 'spulung', 'ترطيب', 'جاف', 'هيشان', 'كيراتين', 'ارجان'],
      fall: ['kesh king', 'anti-hairfall', 'onion', 'bhringaraj', 'tonikum', 'tonic', '108', 'sesa', 'تساقط', 'فروه', 'بصل', 'تقويه'],
      dandruff: ['ketoconazole', 'dancel', 'tonikum', 'cooling', 'cica', 'shampoo', 'قشره', 'فروه', 'مهدئ']
    }[concern] || [];

    const stepsSpec = [
      { label: 'الخطوة 1 · الغسيل / الشامبو', sections: ['shampoos'] },
      { label: 'الخطوة 2 · تونيك فروة الرأس', sections: ['tonics'] },
      { label: 'الخطوة 3 · زيت أو ماسك تغذية', sections: ['hairoils', 'hairmasks'] },
      { label: 'الخطوة 4 · سيروم اللمسة الأخيرة', sections: ['hairserums'] }
    ];

    const scoreProduct = p => concernKeywords.reduce(
      (sum, k) => sum + (p._haystack.includes(normalizeText(k)) ? 3 : 0),
      0
    );

    const chosen = [];
    let runningTotal = 0;

    for (const step of stepsSpec) {
      const candidates = state.products
        .filter(p => step.sections.includes(p.section_id) && !(step.sections.includes('shampoos') && /leave-in|leave in/.test(p._haystack)) && !(step.sections.includes('tonics') && /cica cooling|tea tree|procsin/.test(p._haystack)))
        .map(p => ({ p, score: scoreProduct(p) }))
        .sort((a, b) => b.score - a.score || a.p.price - b.p.price);

      const pick = candidates.find(c => runningTotal + c.p.price <= budget);
      if (pick) {
        chosen.push({ step: step.label, product: pick.p });
        runningTotal += pick.p.price;
      }
    }

    return chosen;
  }

  function renderRoutineCardsHtml(routine) {
    if (!routine.length) {
      return '<p>مفيش منتجات مطابقة للميزانية دي حالياً، جرّب ترفع الميزانية شوية.</p>';
    }
    const total = routine.reduce((sum, x) => sum + x.product.price, 0);
    const ids = routine.map(x => x.product.id).join(',');
    const freeNote = total >= CONFIG.freeShippingThreshold
      ? '🎉 مؤهل للشحن المجاني'
      : `فاضلك ${formatMoney(CONFIG.freeShippingThreshold - total)} للشحن المجاني`;

    return `
      <div class="routine-results">
        <div class="routine-summary">
          <div>
            <strong>إجمالي الروتين (${routine.length} منتجات): ${formatMoney(total)}</strong>
            <div style="font-size:12.5px;color:var(--ink-secondary)">${freeNote}</div>
          </div>
          <button type="button" class="btn btn-primary" data-action="add-routine" data-ids="${escapeHtml(ids)}">
            ضيف الروتين كله للسلة
          </button>
        </div>

        ${routine.map(({ step, product: p }) => `
          <div class="routine-card">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
            <div>
              <div class="routine-step-label">${escapeHtml(step)}</div>
              <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
              <div class="related-item-price">${escapeHtml(p.price_text)}</div>
            </div>
            <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(p.id)}">ضيف +</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  function openSkinQuiz(showResults = true) {
    const q = state.quiz;
    const skinTypes = ['دهنية', 'جافة', 'مختلطة', 'حساسة'];
    const concerns = [
      { id: 'acne', label: 'حبوب وبثور' },
      { id: 'dry', label: 'جفاف وشد' },
      { id: 'dark', label: 'تصبغات ونضارة' },
      { id: 'aging', label: 'خطوط وتجاعيد' }
    ];
    const budgets = [
      { val: 800, label: 'لحد 800 ج.م' },
      { val: 1500, label: 'لحد 1500 ج.م' },
      { val: 99999, label: 'ميزانية مفتوحة' }
    ];

    const routine = showResults ? buildSkinRoutine(q.skinType, q.skinConcern, q.skinBudget) : [];

    const html = `
      <div class="quiz-body">
        <h2>اختبار البشرة وترشيح الروتين ✨</h2>
        <p class="quiz-lead">اختار نوع بشرتك وهدفك وميزانيتك وهنرتبلك روتين متكامل خطوة بخطوة.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">1. نوع بشرتك إيه؟</span>
          <div class="choice-grid">
            ${skinTypes.map(t => `
              <button type="button" class="choice-btn ${q.skinType === t ? 'selected' : ''}" data-action="quiz-skin-type" data-val="${t}">${t}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">2. أكتر حاجة عايز تعالجها؟</span>
          <div class="choice-grid">
            ${concerns.map(c => `
              <button type="button" class="choice-btn ${q.skinConcern === c.id ? 'selected' : ''}" data-action="quiz-skin-concern" data-val="${c.id}">${c.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">3. ميزانيتك للروتين؟</span>
          <div class="choice-grid">
            ${budgets.map(b => `
              <button type="button" class="choice-btn ${q.skinBudget === b.val ? 'selected' : ''}" data-action="quiz-skin-budget" data-val="${b.val}">${b.label}</button>
            `).join('')}
          </div>
        </div>

        ${renderRoutineCardsHtml(routine)}
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'skin-quiz' } });
  }

  function openHairQuiz() {
    const q = state.quiz;
    const concerns = [
      { id: 'dry', label: 'جفاف وهيشان وتلف' },
      { id: 'fall', label: 'تساقط وتقوية' },
      { id: 'dandruff', label: 'قشرة وفروة الرأس' }
    ];
    const budgets = [
      { val: 600, label: 'لحد 600 ج.م' },
      { val: 1200, label: 'لحد 1200 ج.م' },
      { val: 99999, label: 'ميزانية مفتوحة' }
    ];

    const routine = buildHairRoutine(q.hairConcern, q.hairBudget);

    const html = `
      <div class="quiz-body">
        <h2>اختبار الشعر وترشيح الروتين 💇</h2>
        <p class="quiz-lead">اختار مشكلتك الأساسية والميزانية وهنرشحلك روتين من منتجات الشعر فقط.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">1. إيه أكتر مشكلة بتواجه شعرك؟</span>
          <div class="choice-grid">
            ${concerns.map(c => `
              <button type="button" class="choice-btn ${q.hairConcern === c.id ? 'selected' : ''}" data-action="quiz-hair-concern" data-val="${c.id}">${c.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">2. ميزانيتك؟</span>
          <div class="choice-grid">
            ${budgets.map(b => `
              <button type="button" class="choice-btn ${q.hairBudget === b.val ? 'selected' : ''}" data-action="quiz-hair-budget" data-val="${b.val}">${b.label}</button>
            `).join('')}
          </div>
        </div>

        ${renderRoutineCardsHtml(routine)}
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'hair-quiz' } });
  }

  function openGuide(type) {
    const isSkin = type === 'skin';
    const html = isSkin
      ? `
        <div class="quiz-body">
          <h2>إزاي أعرف نوع بشرتي؟</h2>
          <p class="quiz-lead">اختبار بسيط في البيت: اغسل وشك بغسول لطيف وسيبه ساعة كاملة من غير أي منتجات، وبعدين لاحظ بشرتك:</p>
          <div class="guide-cards">
            <div class="guide-card">
              <h4>البشرة الدهنية</h4>
              <p>لمعان واضح في الوش كله مع مسام أوسع وميل لظهور الحبوب أو الرؤوس السوداء.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة الجافة</h4>
              <p>إحساس بالشد أو خشونة أو قشور خفيفة، وبتحتاج ترطيب غني ومستمر.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة المختلطة</h4>
              <p>لمعان في الجبهة والأنف والدقن (T-Zone)، بينما الخدود عادية أو مايلة للجفاف.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة الحساسة</h4>
              <p>بتحمر أو تلسع بسرعة مع المنتجات القوية أو العطور، وبتحب مكونات مهدئة زي السنتيلا والبانثينول.</p>
            </div>
          </div>
          <div style="margin-top:18px;text-align:center">
            <button type="button" class="btn btn-primary" data-open="skin-quiz">ابدأ اختبار البشرة ورشّحلي روتين ✨</button>
          </div>
        </div>
      `
      : `
        <div class="quiz-body">
          <h2>إزاي أعرف نوع شعري؟</h2>
          <p class="quiz-lead">بص على شعرك وفروة راسك بعد الغسيل بيوم كامل ولاحظ العلامات دي:</p>
          <div class="guide-cards">
            <div class="guide-card">
              <h4>الشعر الدهني</h4>
              <p>الجذور بتزيت بسرعة وتحتاج غسيل متكرر، وبيليق معاه شامبو متوازن وتونيك فروة.</p>
            </div>
            <div class="guide-card">
              <h4>الشعر الجاف والهايش</h4>
              <p>ملمس ناشف وبيهيش بسهولة، وبيستفيد جداً من الزيوت والماسكات والبلسم والسيروم.</p>
            </div>
            <div class="guide-card">
              <h4>الشعر المختلط</h4>
              <p>فروة الرأس دهنية لكن الأطراف ناشفة؛ اغسل الفروة كويس وركّز البلسم والزيت على الأطراف.</p>
            </div>
            <div class="guide-card">
              <h4>التساقط والقشرة</h4>
              <p>لو فيه قشرة ابدأ بشامبو مخصص للقشرة؛ وللتساقط استخدم زيت أعشاب أو تونيك فروة بانتظام.</p>
            </div>
          </div>
          <div style="margin-top:18px;text-align:center">
            <button type="button" class="btn btn-primary" data-open="hair-quiz">ابدأ اختبار الشعر ورشّحلي روتين 💇</button>
          </div>
        </div>
      `;

    showModal(html, { narrow: true, modalState: { type: `${type}-guide` } });
  }

  /* ========================================================================
     Filter Helpers & Event Wiring
     ======================================================================== */

  function resetAllFilters({ scrollToCatalog = false } = {}) {
    state.filters = {
      section: 'all',
      quickGroup: '',
      concern: '',
      maxPrice: 99999,
      sort: 'default',
      query: '',
      wishlistOnly: false
    };
    dom.searchInput.value = '';
    dom.searchClearBtn.classList.remove('visible');
    dom.concernFilter.value = '';
    dom.priceFilter.value = '99999';
    dom.sortFilter.value = 'default';
    updateHeaderCounters();
    renderSectionChips();
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function applyQuickGroup(groupKey) {
    closeMenu();
    if (!QUICK_GROUPS[groupKey]) return;
    state.filters.section = 'all';
    state.filters.wishlistOnly = false;
    state.filters.concern = '';
    state.filters.quickGroup = groupKey;
    dom.concernFilter.value = '';
    updateHeaderCounters();
    renderSectionChips();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }

  async function copyProductLink(productId) {
    const url = new URL(window.location.href);
    url.searchParams.set('product', productId);
    const shareUrl = url.toString();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tmp = document.createElement('input');
        tmp.value = shareUrl;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('تم نسخ رابط المنتج ✓');
    } catch {
      showToast('تعذر النسخ، يمكنك نسخ الرابط من شريط العنوان');
    }
  }

  function handleDelegatedClick(event) {
    const openTrigger = event.target.closest('[data-open]');
    if (openTrigger) {
      const target = openTrigger.dataset.open;
      if (target === 'skin-quiz') openSkinQuiz();
      else if (target === 'hair-quiz') openHairQuiz();
      else if (target === 'skin-guide') openGuide('skin');
      else if (target === 'hair-guide') openGuide('hair');
      return;
    }

    const groupTrigger = event.target.closest('[data-quick-group]');
    if (groupTrigger) {
      applyQuickGroup(groupTrigger.dataset.quickGroup);
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    switch (action) {
      case 'toggle-wish':
        event.stopPropagation();
        toggleWishlist(id);
        break;
      case 'open-product':
        openProductModal(id);
        break;
      case 'cart-add':
      case 'cart-inc':
        event.stopPropagation();
        updateCart(id, 1);
        break;
      case 'cart-dec':
        event.stopPropagation();
        updateCart(id, -1);
        break;
      case 'set-section':
        state.filters.section = actionEl.dataset.section || 'all';
        state.filters.quickGroup = '';
        state.filters.wishlistOnly = false;
        updateHeaderCounters();
        renderSectionChips();
        renderCatalog();
        if (state.filters.section !== 'all') {
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'clear-filters':
        resetAllFilters();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'close-cart':
        closeCart();
        break;
      case 'copy-link':
        copyProductLink(id);
        break;
      case 'switch-gallery': {
        const mainImg = document.getElementById('detailMainImg');
        const nextSrc = actionEl.dataset.src;
        if (mainImg && nextSrc) {
          mainImg.src = nextSrc;
          dom.modalSheet.querySelectorAll('.detail-thumb').forEach(btn => {
            btn.classList.toggle('active', btn === actionEl);
          });
        }
        break;
      }
      case 'add-routine': {
        const ids = (actionEl.dataset.ids || '').split(',').filter(Boolean);
        addBatchToCart(ids);
        break;
      }
      case 'quiz-skin-type':
        state.quiz.skinType = actionEl.dataset.val;
        openSkinQuiz();
        break;
      case 'quiz-skin-concern':
        state.quiz.skinConcern = actionEl.dataset.val;
        openSkinQuiz();
        break;
      case 'quiz-skin-budget':
        state.quiz.skinBudget = Number(actionEl.dataset.val) || 1500;
        openSkinQuiz();
        break;
      case 'quiz-hair-concern':
        state.quiz.hairConcern = actionEl.dataset.val;
        openHairQuiz();
        break;
      case 'quiz-hair-budget':
        state.quiz.hairBudget = Number(actionEl.dataset.val) || 1200;
        openHairQuiz();
        break;
      case 'retry-load':
        loadCatalog();
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', handleDelegatedClick);

    document.addEventListener('error', event => {
      const target = event.target;
      if (target instanceof HTMLImageElement && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = '1';
        target.classList.add('img-fallback');
        target.src = 'kutila-mark.png';
      }
    }, true);

    dom.menuBtn.addEventListener('click', openMenu);
    dom.closeMenuBtn.addEventListener('click', closeMenu);
    dom.cartBtn.addEventListener('click', openCart);
    dom.closeCartBtn.addEventListener('click', closeCart);

    dom.clearCartBtn.addEventListener('click', () => {
      state.cart = {};
      saveJson(CONFIG.storageCartKey, state.cart);
      updateHeaderCounters();
      renderCartDrawer();
      renderCatalog();
      showToast('تم تفريغ السلة');
    });

    dom.overlay.addEventListener('click', () => {
      closeMenu();
      closeCart();
    });

    dom.modalBackdrop.addEventListener('click', e => {
      if (e.target === dom.modalBackdrop) closeModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (dom.modalBackdrop.classList.contains('open')) closeModal();
        else if (dom.cartDrawer.classList.contains('open')) closeCart();
        else if (dom.sideMenu.classList.contains('open')) closeMenu();
      }
    });

    dom.brandHome.addEventListener('click', e => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dom.focusSearchBtn.addEventListener('click', () => {
      dom.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => dom.searchInput.focus(), 200);
    });

    dom.wishlistFilterBtn.addEventListener('click', () => {
      state.filters.wishlistOnly = !state.filters.wishlistOnly;
      if (state.filters.wishlistOnly) {
        state.filters.section = 'all';
        state.filters.quickGroup = '';
      }
      updateHeaderCounters();
      renderSectionChips();
      renderCatalog();
      if (state.filters.wishlistOnly) {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      }
    });

    dom.heroSkinQuizBtn.addEventListener('click', () => openSkinQuiz());
    dom.heroHairQuizBtn.addEventListener('click', () => openHairQuiz());

    let searchDebounce;
    dom.searchInput.addEventListener('input', e => {
      const val = e.target.value;
      dom.searchClearBtn.classList.toggle('visible', val.length > 0);
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        state.filters.query = val.trim();
        renderCatalog();
      }, 120);
    });

    dom.searchClearBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      dom.searchClearBtn.classList.remove('visible');
      state.filters.query = '';
      renderCatalog();
      dom.searchInput.focus();
    });

    dom.concernFilter.addEventListener('change', e => {
      state.filters.concern = e.target.value;
      state.filters.quickGroup = '';
      renderCatalog();
    });

    dom.priceFilter.addEventListener('change', e => {
      state.filters.maxPrice = Number(e.target.value) || 99999;
      renderCatalog();
    });

    dom.sortFilter.addEventListener('change', e => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    dom.clearFiltersBtn.addEventListener('click', () => resetAllFilters());

    dom.checkoutForm.addEventListener('submit', submitWhatsAppOrder);
    [
      [dom.custName, dom.fieldName],
      [dom.custPhone, dom.fieldPhone],
      [dom.custAddress, dom.fieldAddress]
    ].forEach(([input, wrapper]) => {
      input.addEventListener('input', () => {
        wrapper.classList.remove('invalid');
        persistCustomerForm();
      });
    });
    dom.payMethod.addEventListener('change', persistCustomerForm);

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      dom.siteHeader.classList.toggle('scrolled', y > 12);
      dom.backTopBtn.classList.toggle('visible', y > 500);
    }, { passive: true });

    dom.backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initIntroSplash() {
    const splash = document.getElementById('introSplash');
    const video = document.getElementById('introVideo');
    const skipBtn = document.getElementById('introSkipBtn');
    if (!splash) return;

    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem('kutilaIntroSeen') === '1';
    } catch {
      alreadyShown = false;
    }

    if (params.has('product') || reducedMotion || alreadyShown) {
      splash.remove();
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      try {
        sessionStorage.setItem('kutilaIntroSeen', '1');
      } catch {
        // Ignore storage errors
      }
      splash.classList.add('hidden');
      setTimeout(() => splash.remove(), 600);
    };

    const timer = setTimeout(dismiss, 4200);
    const finishNow = () => {
      clearTimeout(timer);
      dismiss();
    };

    if (skipBtn) skipBtn.addEventListener('click', finishNow);
    if (video) {
      video.addEventListener('ended', finishNow);
      video.addEventListener('error', finishNow);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initIntroSplash();
    cacheDom();
    bindEvents();
    loadCatalog();
  });
})();
