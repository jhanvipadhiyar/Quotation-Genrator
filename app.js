(() => {
  'use strict';

  const STORAGE_KEY_SETTINGS = 'diya_quote_settings_v1';
  const STORAGE_KEY_HISTORY = 'diya_quote_history_v1';
  const STORAGE_KEY_DRAFT = 'diya_quote_draft_v1';

  const AUTO_LINK_OPTIONS = [
    { value: 'manual', label: 'Manual' },
    { value: 'flat', label: 'Flat (—)' },
    { value: 'auto_profile', label: 'Auto: Profile' },
    { value: 'auto_hinges', label: 'Auto: Hinges' },
    { value: 'auto_connectors', label: 'Auto: Connectors' },
    { value: 'auto_glass', label: 'Auto: Glass Sq.Ft.' },
    { value: 'auto_labour', label: 'Auto: Labour' },
  ];

  // Comprehensive searchable catalog for Indian aluminum & glass industry (keeping exact Diya Enterprise defaults)
  const ITEM_CATALOG = [
    // Aluminum Profiles (20 mm → 100 mm & Sections)
    { category: 'Aluminum Profiles (Bars)', name: '45 mm Black Profile', rate: 1270, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '45 mm Champagne / Rose Gold Profile', rate: 1350, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '45 mm Anodized / Silver Profile', rate: 1180, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '20 mm Profile (Black / Anodized)', rate: 950, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '22 mm Slim Profile', rate: 1020, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '25 mm Profile (Black / Rose Gold)', rate: 1080, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '50 mm Heavy Profile', rate: 1550, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '60 mm Partition Profile', rate: 1680, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '63 mm Partition / Door Profile', rate: 1750, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '90 mm Heavy Frame Profile', rate: 2150, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '90 mm Sliding Track Profile', rate: 2250, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: '100 mm Office Partition Profile', rate: 2400, unit: 'bar', mode: 'auto_profile' },
    { category: 'Aluminum Profiles (Bars)', name: 'G-Profile Handle', rate: 850, unit: 'bar', mode: 'manual' },
    { category: 'Aluminum Profiles (Bars)', name: 'J-Profile / C-Profile', rate: 780, unit: 'bar', mode: 'manual' },
    { category: 'Aluminum Profiles (Bars)', name: 'T-Profile / Divider Profile', rate: 680, unit: 'bar', mode: 'manual' },
    { category: 'Aluminum Profiles (Bars)', name: 'U-Channel (12 mm / 19 mm)', rate: 450, unit: 'bar', mode: 'manual' },
    { category: 'Aluminum Profiles (Bars)', name: 'Top / Bottom Track (2T / 3T)', rate: 1450, unit: 'bar', mode: 'manual' },
    { category: 'Aluminum Profiles (Bars)', name: 'Interlock Section (Sliding)', rate: 980, unit: 'bar', mode: 'manual' },

    // Glass & Mirrors (Sq.Ft)
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Glass', rate: 100, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Clear Glass 5 mm', rate: 85, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Clear Glass 8 mm', rate: 135, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Clear Glass 10 mm', rate: 175, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Clear Glass 12 mm', rate: 210, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Toughened Glass 5 mm', rate: 130, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Toughened Glass 8 mm', rate: 195, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Toughened Glass 10 mm', rate: 240, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Toughened Glass 12 mm', rate: 290, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Laminated Safety Glass', rate: 380, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'DGU Glass (Double Glazed)', rate: 480, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Fluted / Reeded Glass', rate: 195, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Frosted / Acid-Etched Glass', rate: 170, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Tinted Glass (Grey / Bronze / Black)', rate: 155, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Back Painted / Lacquered Glass (5 mm)', rate: 260, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Fabric / Mesh Laminated Glass', rate: 420, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Glass & Mirrors (Sq.Ft)', name: 'Mirror (Clear / Rose Gold / Grey)', rate: 185, unit: 'sq.ft', mode: 'auto_glass' },

    // Hardware & Accessories
    { category: 'Hardware & Fittings', name: 'Hing (Hinges)', rate: 250, unit: 'pc', mode: 'auto_hinges' },
    { category: 'Hardware & Fittings', name: 'Connector', rate: 100, unit: 'pc', mode: 'auto_connectors' },
    { category: 'Hardware & Fittings', name: 'Soft Close Hinge', rate: 320, unit: 'pc', mode: 'auto_hinges' },
    { category: 'Hardware & Fittings', name: 'Hydraulic Door Hinge', rate: 420, unit: 'pc', mode: 'auto_hinges' },
    { category: 'Hardware & Fittings', name: 'Corner Cleat / L-Bracket', rate: 65, unit: 'pc', mode: 'auto_connectors' },
    { category: 'Hardware & Fittings', name: 'Aluminum Handle', rate: 220, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'SS Pull Handle (H-Type 18" / 24")', rate: 1200, unit: 'pair', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Patch Fitting (Top / Bottom / L-Patch)', rate: 1450, unit: 'set', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Floor Spring (Heavy Duty)', rate: 3800, unit: 'set', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Door Closer (Hydraulic)', rate: 1650, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Shower Hinge (Glass-to-Glass / Wall)', rate: 1250, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Sliding Roller / Bearing Wheel', rate: 180, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Concealed / Mortise Lock', rate: 950, unit: 'set', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Touch Lock / Star Lock (Sliding)', rate: 280, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Tower Bolt / Aldrop', rate: 240, unit: 'pc', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'EPDM Rubber Gasket / Wool Pile', rate: 25, unit: 'rft', mode: 'manual' },
    { category: 'Hardware & Fittings', name: 'Mosquito Mesh (SS / Fiberglass)', rate: 65, unit: 'sq.ft', mode: 'manual' },

    // Doors, Windows & Systems (Sq.Ft — ref DE/2024/08/10)
    { category: 'Doors, Windows & Systems', name: 'Glass Door', rate: 1150, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Glass Double Door', rate: 850, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Openable Double Door', rate: 850, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Domel Sliding Window', rate: 750, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Domel Sliding Window (Standard)', rate: 650, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Domal 2-Track Sliding Window', rate: 620, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Domal 3-Track Sliding Window + Mesh', rate: 780, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Openable Glass Window', rate: 700, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Casement / Top-Hung Window', rate: 680, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Window', rate: 850, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Fix Glass with Frame', rate: 350, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Fixed Glass with Frame (Heavy)', rate: 450, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Fixed DGU Glass with Frame', rate: 600, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Mosquito Zali', rate: 200, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Slim Frame Sliding Door (Sync / Telescopic)', rate: 1350, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Bi-Fold / Folding Glass Door', rate: 1450, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Frameless Glass Partition (12 mm)', rate: 520, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Office Glass Partition (Aluminium Frame)', rate: 480, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Bathroom Shower Cubicle / Partition', rate: 850, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Kitchen Wardrobe Profile Shutter', rate: 650, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Ventilator / Exhaust Louver Window', rate: 550, unit: 'sq.ft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'Glass Railing (12 mm Toughened + SS)', rate: 1400, unit: 'rft', mode: 'manual' },
    { category: 'Doors, Windows & Systems', name: 'ACP / Glass Facade Cladding', rate: 420, unit: 'sq.ft', mode: 'manual' },

    // Labour, Transport & Services
    { category: 'Labour & Services', name: 'Labor (Labour)', rate: 450, unit: 'unit', mode: 'auto_labour' },
    { category: 'Labour & Services', name: 'Installation / Fixing Charges', rate: 120, unit: 'sq.ft', mode: 'auto_glass' },
    { category: 'Labour & Services', name: 'Glass Edge Polishing / Beveling', rate: 35, unit: 'rft', mode: 'manual' },
    { category: 'Labour & Services', name: 'Holes / Cutout Charges (Toughened)', rate: 150, unit: 'pc', mode: 'manual' },
    { category: 'Labour & Services', name: 'Transport', rate: 0, amount: 800, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Transportation + Labour', rate: 0, amount: 5000, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Silicon & Sealant', rate: 0, amount: 350, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Fitting Charges', rate: 0, amount: 500, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Old Window Dismantling & Removal', rate: 0, amount: 1500, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Scaffolding / Lifting Charges', rate: 0, amount: 2500, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Waterproofing & Weather Sealant', rate: 0, amount: 600, unit: 'flat', mode: 'flat' },
    { category: 'Labour & Services', name: 'Loading & Unloading Charges', rate: 0, amount: 700, unit: 'flat', mode: 'flat' },
  ];

  const QUICK_PRESETS = {
    '45 mm Black Profile': { name: '45 mm Black Profile', rate: 1270, mode: 'auto_profile' },
    '90 mm Heavy Frame Profile': { name: '90 mm Heavy Frame Profile', rate: 2150, mode: 'auto_profile' },
    'Fluted / Reeded Glass': { name: 'Fluted / Reeded Glass', rate: 195, mode: 'auto_glass' },
    'Handle': { name: 'Aluminum Handle', rate: 220, mode: 'manual' },
    'G-Profile': { name: 'G-Profile Handle', rate: 850, mode: 'manual' },
    'Soft Close Hinge': { name: 'Soft Close Hinge', rate: 320, mode: 'auto_hinges' },
    'Silicon & Sealant': { name: 'Silicon & Sealant', rate: 350, mode: 'flat', amount: 350 },
    'Fitting Charges': { name: 'Fitting Charges', rate: 500, mode: 'flat', amount: 500 },
  };

  function getDefaultCompanies() {
    return {
      diya_enterprise: {
        id: 'diya_enterprise',
        businessLine1: 'Diya',
        businessLine2: 'Enterprise',
        address: 'Shop No. 9, Basement, Balaji Plaza Complex, Judges Bungalows, Bodakdev, Ahmedabad',
        phone: '+91-9904835525',
        gstin: '',
        quotePrefix: 'DE-2026-',
        nextSeq: 1,
        customLogoDataUrl: '',
      },
      diya_interior: {
        id: 'diya_interior',
        businessLine1: 'Diya',
        businessLine2: 'Interior',
        address: 'Shop No. 9, Basement, Balaji Plaza Complex, Judges Bungalows, Bodakdev, Ahmedabad',
        phone: '+91-9904835525',
        gstin: '',
        quotePrefix: 'DI-2026-',
        nextSeq: 1,
        customLogoDataUrl: '',
      },
    };
  }

  function getDefaultSettings() {
    return {
      activeCompanyId: 'diya_enterprise',
      companies: getDefaultCompanies(),
      rules: {
        profileCharge: 'bars', // 'bars' | 'rft'
        barLengthFt: 12,
        wastagePct: 5,
        glassRounding: 'ceil', // 'ceil' | 'half' | 'exact'
        hingesPerShutter: 2,
        tallHeightIn: 48,
        connectorsPerShutter: 2,
        labourMode: 'hinges', // 'hinges' | 'shutters' | 'sqft' | 'manual'
      },
      defaultItems: [
        { name: '45 mm Black Profile', rate: 1270, mode: 'auto_profile', amount: 0 },
        { name: 'Hing (Hinges)', rate: 250, mode: 'auto_hinges', amount: 0 },
        { name: 'Connector', rate: 100, mode: 'auto_connectors', amount: 0 },
        { name: 'Glass', rate: 100, mode: 'auto_glass', amount: 0 },
        { name: 'Labor (Labour)', rate: 450, mode: 'auto_labour', amount: 0 },
        { name: 'Transport', rate: 0, mode: 'flat', amount: 800 },
      ],
    };
  }

  function getCompany(settings, companyId) {
    const id = companyId || settings.activeCompanyId || 'diya_enterprise';
    return (settings.companies && settings.companies[id]) || settings.companies.diya_enterprise;
  }

  function getActiveCompany(settings) {
    return getCompany(settings, settings.activeCompanyId);
  }

  function makeId() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getReferenceQuote() {
    return {
      id: null,
      companyId: 'diya_enterprise',
      customerName: 'Dinesh Bhai',
      customerPhone: '',
      customerAddress: '',
      quoteNo: '',
      quoteDate: '2026-12-26',
      unit: 'in',
      autoSync: true,
      includeMeasuresOnSheet: false,
      measurements: [],
      items: [
        { id: makeId(), name: '45 mm Black Profile', qty: 7, rate: 1270, amount: 8890, mode: 'manual' },
        { id: makeId(), name: 'Hing (Hinges)', qty: 8, rate: 250, amount: 2000, mode: 'manual' },
        { id: makeId(), name: 'Connector', qty: 8, rate: 100, amount: 800, mode: 'manual' },
        { id: makeId(), name: 'Glass', qty: 30, rate: 100, amount: 3000, mode: 'manual' },
        { id: makeId(), name: 'Labor (Labour)', qty: 8, rate: 450, amount: 3600, mode: 'manual' },
        { id: makeId(), name: 'Transport', qty: 0, rate: 0, amount: 800, mode: 'flat' },
      ],
      discount: 0,
      gstEnabled: false,
      gstRate: 18,
      showTerms: false,
      showSignature: false,
      terms: '50% advance with order confirmation. Delivery in 7–10 working days.',
      savedAt: null,
    };
  }

  function getBlankQuote(settings) {
    return {
      id: null,
      companyId: settings.activeCompanyId || 'diya_enterprise',
      customerName: '',
      customerPhone: '',
      customerAddress: '',
      quoteNo: formatQuoteNumber(settings),
      quoteDate: todayIso(),
      unit: 'in',
      autoSync: true,
      includeMeasuresOnSheet: false,
      measurements: [{ id: makeId(), label: 'Shutter 1', width: '', height: '', qty: 1 }],
      items: settings.defaultItems.map((it) => ({
        id: makeId(),
        name: it.name,
        qty: 0,
        rate: Number(it.rate) || 0,
        amount: it.mode === 'flat' ? Number(it.amount) || 0 : 0,
        mode: it.mode,
      })),
      discount: 0,
      gstEnabled: false,
      gstRate: 18,
      showTerms: false,
      showSignature: false,
      terms: '50% advance with order confirmation. Delivery in 7–10 working days.',
      savedAt: null,
    };
  }

  // ==================== LOGO SVG (DIYA ENTERPRISE 'de' & DIYA INTERIOR 'di') ====================
  function getDefaultLogoSvg(className = 'sheet-logo-svg', companyId = 'diya_enterprise') {
    if (companyId === 'diya_interior') {
      return `<svg class="${className}" viewBox="0 0 110 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diya Interior logo">
        <!-- Vertical stem of stylized 'd' with angled chamfered top -->
        <path d="M88 18 L100 6 L100 109 L91 109 L88 101 L88 18 Z" fill="#a2a6ab"/>
        <!-- Outer ring of 'd' bowl wrapping around 'i' -->
        <path d="M89 58 C89 39 74 25 53 25 C29 25 10 43 10 66 C10 89 29 107 53 107 C68 107 80 100 88 89 L80 82 C74 91 64 96 53 96 C35 96 21 83 21 66 C21 49 35 36 53 36 C68 36 78 46 78 60 L89 58 Z" fill="#a2a6ab"/>
        <!-- Inner stylized 'i' -->
        <circle cx="52" cy="48" r="6.5" fill="#1d5f78"/>
        <rect x="46.5" y="60" width="11" height="28" rx="4" fill="#a2a6ab"/>
      </svg>`;
    }
    return `<svg class="${className}" viewBox="0 0 110 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diya Enterprise logo">
      <!-- Vertical stem of stylized 'd' with angled chamfered top & lower kick -->
      <path d="M88 18 L100 6 L100 109 L91 109 L88 101 L88 18 Z" fill="#a2a6ab"/>
      <!-- Outer ring of 'd' bowl wrapping around 'e' -->
      <path d="M89 58 C89 39 74 25 53 25 C29 25 10 43 10 66 C10 89 29 107 53 107 C68 107 80 100 88 89 L80 82 C74 91 64 96 53 96 C35 96 21 83 21 66 C21 49 35 36 53 36 C68 36 78 46 78 60 L89 58 Z" fill="#a2a6ab"/>
      <!-- Inner stylized 'e' -->
      <path d="M77 65 C77 50 66 40 52 40 C37 40 26 51 26 66 C26 81 38 91 54 91 C63 91 71 87 76 81 L68 75 C65 79 60 82 54 82 C44 82 37 76 36 68 L77 68 L77 65 Z M37 60 C39 53 45 49 52 49 C59 49 65 53 66 60 L37 60 Z" fill="#a2a6ab"/>
    </svg>`;
  }

  // ==================== SAFE HELPERS ====================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toNum(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  }

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatINR(num) {
    return round2(toNum(num)).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function formatQty(num) {
    const v = round2(toNum(num));
    if (Number.isInteger(v)) return String(v);
    return v.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function formatRate(num) {
    const v = round2(toNum(num));
    if (Number.isInteger(v)) return v.toLocaleString('en-IN');
    return v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatDateDisplay(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function formatQuoteNumber(settings, companyId) {
    const c = getCompany(settings, companyId);
    const prefix = c.quotePrefix || '';
    const seq = String(Math.max(1, parseInt(c.nextSeq, 10) || 1)).padStart(3, '0');
    return `${prefix}${seq}`;
  }

  // Exact Indian Numbering System converter (Thousand, Lakh, Crore)
  function numberToWordsIndian(num) {
    const ones = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
      'Seventeen', 'Eighteen', 'Nineteen',
    ];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function twoDigits(n) {
      if (n < 20) return ones[n];
      const t = Math.floor(n / 10);
      const o = n % 10;
      return tens[t] + (o ? ' ' + ones[o] : '');
    }

    function threeDigits(n) {
      const h = Math.floor(n / 100);
      const rem = n % 100;
      let res = '';
      if (h) res += ones[h] + ' Hundred';
      if (rem) res += (res ? ' ' : '') + twoDigits(rem);
      return res;
    }

    const abs = Math.abs(round2(num));
    let rupees = Math.floor(abs);
    const paise = Math.round((abs - rupees) * 100);

    if (rupees === 0 && paise === 0) return 'Zero Rupees Only';

    const parts = [];
    const crore = Math.floor(rupees / 10000000);
    rupees %= 10000000;
    const lakh = Math.floor(rupees / 100000);
    rupees %= 100000;
    const thousand = Math.floor(rupees / 1000);
    rupees %= 1000;

    if (crore) parts.push(`${numberToWordsCore(crore)} Crore`);
    if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
    if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
    if (rupees) parts.push(threeDigits(rupees));

    function numberToWordsCore(val) {
      return numberToWordsIndian(val).replace(/ Rupees Only$/, '');
    }

    let out = '';
    if (parts.length) out += parts.join(' ') + (Math.floor(abs) === 1 ? ' Rupee' : ' Rupees');
    if (paise > 0) {
      out += (out ? ' and ' : '') + twoDigits(paise) + (paise === 1 ? ' Paisa' : ' Paise');
    }
    return out + ' Only';
  }

  // ==================== STORAGE ====================
  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (!raw) return getDefaultSettings();
      const parsed = JSON.parse(raw);
      const def = getDefaultSettings();
      const companies = getDefaultCompanies();
      if (parsed.companies) {
        if (parsed.companies.diya_enterprise) {
          companies.diya_enterprise = { ...companies.diya_enterprise, ...parsed.companies.diya_enterprise };
        }
        if (parsed.companies.diya_interior) {
          companies.diya_interior = { ...companies.diya_interior, ...parsed.companies.diya_interior };
        }
      } else if (parsed.businessLine1 || parsed.address || parsed.phone) {
        // Seamless migration from older single-company version
        companies.diya_enterprise = {
          ...companies.diya_enterprise,
          businessLine1: parsed.businessLine1 || 'Diya',
          businessLine2: parsed.businessLine2 || 'Enterprise',
          address: parsed.address || companies.diya_enterprise.address,
          phone: parsed.phone || companies.diya_enterprise.phone,
          gstin: parsed.gstin || '',
          quotePrefix: parsed.quotePrefix || 'DE-2026-',
          nextSeq: parsed.nextSeq || 1,
          customLogoDataUrl: parsed.customLogoDataUrl || '',
        };
      }
      return {
        ...def,
        activeCompanyId: parsed.activeCompanyId === 'diya_interior' ? 'diya_interior' : 'diya_enterprise',
        companies,
        rules: { ...def.rules, ...(parsed.rules || {}) },
        defaultItems: Array.isArray(parsed.defaultItems) && parsed.defaultItems.length
          ? parsed.defaultItems
          : def.defaultItems,
      };
    } catch {
      return getDefaultSettings();
    }
  }

  function saveSettingsToStorage(s) {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(s));
    } catch (e) {
      showToast('Storage full — could not save settings', 'error');
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveHistoryToStorage(h) {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(h));
    } catch {
      showToast('Storage full — export a backup first', 'error');
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_DRAFT);
      if (!raw) return getReferenceQuote();
      const d = JSON.parse(raw);
      if (!d || !Array.isArray(d.items)) return getReferenceQuote();
      return d;
    } catch {
      return getReferenceQuote();
    }
  }

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(state.quote));
    } catch {
      // ignore draft quota errors silently
    }
  }

  // ==================== MEASUREMENT MATH ====================
  function toFeet(val, unit) {
    const n = toNum(val);
    if (n <= 0) return 0;
    if (unit === 'ft') return n;
    if (unit === 'mm') return n / 304.8;
    return n / 12; // inches
  }

  function toInches(val, unit) {
    const n = toNum(val);
    if (n <= 0) return 0;
    if (unit === 'in') return n;
    if (unit === 'ft') return n * 12;
    return n / 25.4; // mm
  }

  function convertUnitValue(val, fromUnit, toUnit) {
    if (val === '' || val === null || val === undefined) return '';
    const n = toNum(val);
    if (n <= 0 || fromUnit === toUnit) return val;
    const inches = toInches(n, fromUnit);
    if (toUnit === 'in') return round2(inches);
    if (toUnit === 'ft') return Math.round((inches / 12) * 1000) / 1000;
    return Math.round(inches * 25.4);
  }

  function computeMeasurements(quote, rules) {
    let totalShutters = 0;
    let rawGlassSqft = 0;
    let totalPerimeterRft = 0;
    let totalHinges = 0;
    let validRows = 0;

    const rowCalcs = quote.measurements.map((m) => {
      const qty = Math.max(0, Math.floor(toNum(m.qty)));
      const wFt = toFeet(m.width, quote.unit);
      const hFt = toFeet(m.height, quote.unit);
      const hIn = toInches(m.height, quote.unit);

      if (wFt <= 0 || hFt <= 0 || qty <= 0) {
        return { sqft: 0, rft: 0, hinges: 0, valid: false };
      }
      validRows += 1;
      const sqft = wFt * hFt * qty;
      const rft = 2 * (wFt + hFt) * qty;
      const baseH = Math.max(0, parseInt(rules.hingesPerShutter, 10) || 0);
      const tallThresh = toNum(rules.tallHeightIn);
      const perShutterH = tallThresh > 0 && hIn > tallThresh ? baseH + 1 : baseH;
      const hinges = perShutterH * qty;

      totalShutters += qty;
      rawGlassSqft += sqft;
      totalPerimeterRft += rft;
      totalHinges += hinges;

      return { sqft: round2(sqft), rft: round2(rft), hinges, valid: true };
    });

    let glassSqft = rawGlassSqft;
    if (rules.glassRounding === 'ceil') {
      glassSqft = Math.ceil(rawGlassSqft - 1e-9);
    } else if (rules.glassRounding === 'half') {
      glassSqft = Math.ceil(rawGlassSqft * 2 - 1e-9) / 2;
    } else {
      glassSqft = round2(rawGlassSqft);
    }

    const wastagePct = Math.max(0, toNum(rules.wastagePct));
    const barLengthFt = Math.max(1, toNum(rules.barLengthFt) || 12);
    const totalRftWithWastage = round2(totalPerimeterRft * (1 + wastagePct / 100));
    const profileBars = totalRftWithWastage > 0 ? Math.ceil(totalRftWithWastage / barLengthFt) : 0;
    const profileQty = rules.profileCharge === 'rft' ? Math.ceil(totalRftWithWastage) : profileBars;

    const connPerShutter = Math.max(0, parseInt(rules.connectorsPerShutter, 10) || 0);
    const totalConnectors = totalShutters * connPerShutter;

    let totalLabour = 0;
    if (rules.labourMode === 'hinges') totalLabour = totalHinges;
    else if (rules.labourMode === 'shutters') totalLabour = totalShutters;
    else if (rules.labourMode === 'sqft') totalLabour = glassSqft;

    return {
      validRows,
      rowCalcs,
      totalShutters,
      rawGlassSqft: round2(rawGlassSqft),
      glassSqft,
      totalPerimeterRft: round2(totalPerimeterRft),
      totalRftWithWastage,
      barLengthFt,
      wastagePct,
      profileBars,
      profileQty,
      totalHinges,
      totalConnectors,
      totalLabour,
    };
  }

  function applyAutoMeasurements(force = false) {
    const calc = computeMeasurements(state.quote, state.settings.rules);
    if (!force && (!state.quote.autoSync || calc.validRows === 0)) return calc;
    if (force && calc.validRows === 0) {
      showToast('Add at least one valid size row first', 'error');
      return calc;
    }

    state.quote.items.forEach((item) => {
      if (item.mode === 'auto_profile') item.qty = calc.profileQty;
      else if (item.mode === 'auto_hinges') item.qty = calc.totalHinges;
      else if (item.mode === 'auto_connectors') item.qty = calc.totalConnectors;
      else if (item.mode === 'auto_glass') item.qty = calc.glassSqft;
      else if (item.mode === 'auto_labour' && state.settings.rules.labourMode !== 'manual') {
        item.qty = calc.totalLabour;
      }
      if (item.mode !== 'flat') {
        item.amount = round2(toNum(item.qty) * toNum(item.rate));
      }
    });
    return calc;
  }

  function computeTotals(quote) {
    let subtotal = 0;
    quote.items.forEach((item) => {
      if (item.mode === 'flat') {
        subtotal += toNum(item.amount);
      } else {
        subtotal += round2(toNum(item.qty) * toNum(item.rate));
      }
    });
    subtotal = round2(subtotal);

    const discount = Math.min(subtotal, Math.max(0, toNum(quote.discount)));
    const afterDiscount = round2(subtotal - discount);

    const gstRate = quote.gstEnabled ? Math.max(0, toNum(quote.gstRate)) : 0;
    const gstAmount = quote.gstEnabled ? round2((afterDiscount * gstRate) / 100) : 0;
    const cgst = round2(gstAmount / 2);
    const sgst = round2(gstAmount - cgst);

    const grandTotal = round2(afterDiscount + gstAmount);
    return { subtotal, discount, afterDiscount, gstRate, gstAmount, cgst, sgst, grandTotal };
  }

  // ==================== STATE ====================
  const state = {
    settings: loadSettings(),
    history: loadHistory(),
    quote: loadDraft(),
    activeView: 'builder',
    editingCompanyId: null,
    historyFilter: 'all',
  };
  state.editingCompanyId = state.settings.activeCompanyId || 'diya_enterprise';

  // ==================== DOM REFS ====================
  const el = (id) => document.getElementById(id);

  // ==================== TOAST & CONFIRM ====================
  function showToast(msg, type = 'default') {
    const c = el('toastContainer');
    const div = document.createElement('div');
    div.className = `toast ${type}`;
    div.textContent = msg;
    c.appendChild(div);
    setTimeout(() => {
      div.remove();
    }, 2900);
  }

  let confirmCallback = null;
  function askConfirm(title, message, okLabel = 'Confirm', onOk) {
    el('confirmTitle').textContent = title;
    el('confirmMessage').textContent = message;
    el('confirmOk').textContent = okLabel;
    el('confirmModal').hidden = false;
    confirmCallback = onOk;
  }

  el('confirmCancel').addEventListener('click', () => {
    el('confirmModal').hidden = true;
    confirmCallback = null;
  });
  el('confirmOk').addEventListener('click', () => {
    el('confirmModal').hidden = true;
    if (confirmCallback) confirmCallback();
    confirmCallback = null;
  });

  // ==================== RENDER BRANDING ====================
  function renderBranding() {
    const comp = getActiveCompany(state.settings);
    const compId = comp.id || state.settings.activeCompanyId || 'diya_enterprise';
    const fullName = [comp.businessLine1, comp.businessLine2].filter(Boolean).join(' ').trim() || 'Diya Enterprise';
    el('topbarBusinessName').textContent = fullName;
    el('sheetSigFor').textContent = `For, ${fullName}`;
    el('sheetAddress').textContent = comp.address || '';
    el('sheetPhone').textContent = comp.phone ? `Phone: ${comp.phone}` : '';

    document.querySelectorAll('.company-pill[data-company]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.company === compId);
    });

    const gstinEl = el('sheetGstin');
    if (comp.gstin && comp.gstin.trim()) {
      gstinEl.textContent = `GSTIN: ${comp.gstin.trim()}`;
      gstinEl.hidden = false;
    } else {
      gstinEl.hidden = true;
    }

    // Mini logo & sheet logo
    if (comp.customLogoDataUrl) {
      el('miniLogoMount').innerHTML = `<img src="${escapeHtml(comp.customLogoDataUrl)}" alt="" />`;
      el('sheetLogoBlock').innerHTML = `<img class="sheet-logo-custom" src="${escapeHtml(comp.customLogoDataUrl)}" alt="${escapeHtml(fullName)}" />`;
    } else {
      el('miniLogoMount').innerHTML = getDefaultLogoSvg('', compId);
      el('sheetLogoBlock').innerHTML = `
        ${getDefaultLogoSvg('sheet-logo-svg', compId)}
        <div class="sheet-logo-text">
          <span class="sheet-logo-line1">${escapeHtml(comp.businessLine1 || 'Diya')}</span>
          <span class="sheet-logo-line2">${escapeHtml(comp.businessLine2 || 'Enterprise')}</span>
        </div>
      `;
    }

    // Update settings logo thumb for currently edited company
    const editComp = getCompany(state.settings, state.editingCompanyId || compId);
    if (editComp.customLogoDataUrl) {
      el('settingsLogoPreview').innerHTML = `<img src="${escapeHtml(editComp.customLogoDataUrl)}" alt="Logo preview" />`;
    } else {
      el('settingsLogoPreview').innerHTML = getDefaultLogoSvg('', editComp.id);
    }
  }

  // ==================== RENDER MEASUREMENTS ====================
  function renderMeasurements() {
    const q = state.quote;
    const unitLabel = q.unit === 'mm' ? 'mm' : q.unit === 'ft' ? 'ft' : 'in';
    el('thWidth').textContent = `Width (${unitLabel})`;
    el('thHeight').textContent = `Height (${unitLabel})`;

    document.querySelectorAll('.unit-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.unit === q.unit);
    });

    const calc = computeMeasurements(q, state.settings.rules);
    const tbody = el('measureBody');
    const emptyHint = el('emptyMeasureHint');

    if (q.measurements.length === 0) {
      tbody.innerHTML = '';
      emptyHint.hidden = false;
    } else {
      emptyHint.hidden = true;
      tbody.innerHTML = q.measurements
        .map((m, i) => {
          const rc = calc.rowCalcs[i];
          return `<tr data-mid="${escapeHtml(m.id)}">
            <td><input type="text" class="m-label" data-field="label" value="${escapeHtml(m.label)}" placeholder="e.g. Shutter ${i + 1}" /></td>
            <td><input type="number" class="num-input m-num" data-field="width" min="0" step="any" value="${escapeHtml(m.width)}" placeholder="0" /></td>
            <td><input type="number" class="num-input m-num" data-field="height" min="0" step="any" value="${escapeHtml(m.height)}" placeholder="0" /></td>
            <td><input type="number" class="qty-input m-num" data-field="qty" min="1" step="1" value="${escapeHtml(m.qty)}" placeholder="1" /></td>
            <td class="col-calc">${rc.valid ? formatQty(rc.sqft) : '—'}</td>
            <td class="col-calc">${rc.valid ? formatQty(rc.rft) : '—'}</td>
            <td class="col-act">
              <button type="button" class="row-icon-btn delete m-del" title="Remove row" aria-label="Remove row">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
              </button>
            </td>
          </tr>`;
        })
        .join('');
    }

    el('sumShutters').textContent = `${calc.totalShutters}`;
    el('sumGlassSqft').textContent = `${formatQty(calc.glassSqft)} sq.ft.`;
    el('sumProfileRft').textContent = `${formatQty(calc.totalRftWithWastage)} rft`;
    el('sumProfileBars').textContent = `${calc.profileBars} bar${calc.profileBars === 1 ? '' : 's'} (${calc.barLengthFt}ft)`;
    el('sumHardware').textContent = `${calc.totalHinges} / ${calc.totalConnectors}`;
    el('sumRulesHint').textContent = `${state.settings.rules.hingesPerShutter} hinge, ${state.settings.rules.connectorsPerShutter} conn/pc`;

    const profileModeTxt =
      state.settings.rules.profileCharge === 'rft'
        ? `charging per Rft`
        : `${calc.barLengthFt} ft bars`;
    el('measureRuleNote').textContent =
      calc.validRows > 0
        ? `Includes ${calc.wastagePct}% profile wastage (${formatQty(calc.totalPerimeterRft)} net → ${formatQty(calc.totalRftWithWastage)} rft, ${profileModeTxt}). Glass raw: ${formatQty(calc.rawGlassSqft)} sq.ft. Change formulas anytime in Rates & Setup.`
        : '';

    return calc;
  }

  // ==================== RENDER ITEMS EDITOR ====================
  function renderItemsEditor() {
    const list = el('itemsList');
    const items = state.quote.items;

    list.innerHTML = items
      .map((item, idx) => {
        const isFlat = item.mode === 'flat';
        const isAuto = item.mode.startsWith('auto_');
        const amount = isFlat ? toNum(item.amount) : round2(toNum(item.qty) * toNum(item.rate));
        const modeOpts = AUTO_LINK_OPTIONS.map(
          (o) => `<option value="${o.value}" ${item.mode === o.value ? 'selected' : ''}>${o.label}</option>`
        ).join('');

        return `<div class="item-card ${isAuto ? 'is-auto' : ''}" data-iid="${escapeHtml(item.id)}">
          <div class="item-card-top">
            <span class="item-sr">${idx + 1}</span>
            <div class="item-combobox">
              <input type="text" class="item-name-input" data-field="name" value="${escapeHtml(item.name)}" placeholder="Search or type item..." autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list" />
              <button type="button" class="combo-toggle" title="Browse items" aria-label="Show item list">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="combo-menu" role="listbox" hidden></div>
            </div>
            <div class="item-controls-inline">
              <select class="mode-select" data-field="mode" aria-label="Calculation mode">${modeOpts}</select>
              <button type="button" class="row-icon-btn item-up" title="Move up" ${idx === 0 ? 'disabled style="opacity:0.3"' : ''}>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
              </button>
              <button type="button" class="row-icon-btn item-down" title="Move down" ${idx === items.length - 1 ? 'disabled style="opacity:0.3"' : ''}>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <button type="button" class="row-icon-btn delete item-del" title="Delete item">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
          ${
            isFlat
              ? `<div class="item-card-bottom is-flat">
                  <div class="mini-field">
                    <label>Fixed / Flat Amount (₹)</label>
                    <input type="number" class="item-num" data-field="amount" min="0" step="any" value="${escapeHtml(item.amount)}" placeholder="0" style="text-align:right;font-weight:700;" />
                  </div>
                </div>`
              : `<div class="item-card-bottom">
                  <div class="mini-field">
                    <label>Qty.${isAuto ? ' (Auto)' : ''}</label>
                    <input type="number" class="item-num" data-field="qty" min="0" step="any" value="${escapeHtml(item.qty)}" ${isAuto && state.quote.autoSync ? 'readonly title="Auto-calculated from sizes. Switch dropdown to Manual to edit."' : ''} />
                  </div>
                  <div class="mini-field">
                    <label>Rate (₹)</label>
                    <input type="number" class="item-num" data-field="rate" min="0" step="any" value="${escapeHtml(item.rate)}" />
                  </div>
                  <div class="mini-field">
                    <label>Amount (₹)</label>
                    <div class="item-amount-display">${formatINR(amount)}</div>
                  </div>
                </div>`
          }
        </div>`;
      })
      .join('');
  }

  // ==================== RENDER LIVE QUOTATION SHEET ====================
  function renderSheet() {
    const q = state.quote;
    const totals = computeTotals(q);
    const calc = computeMeasurements(q, state.settings.rules);

    el('sheetCustomerName').textContent = q.customerName || '—';
    el('sheetQuoteNo').textContent = q.quoteNo || '';
    el('sheetDate').textContent = formatDateDisplay(q.quoteDate);

    if (q.customerAddress && q.customerAddress.trim()) {
      el('sheetCustomerSite').textContent = q.customerAddress.trim();
      el('sheetCustomerSiteWrap').hidden = false;
    } else {
      el('sheetCustomerSiteWrap').hidden = true;
    }

    // Table body
    const tbody = el('sheetTableBody');
    if (q.items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#7c8b98;padding:18px;">No items added yet.</td></tr>`;
    } else {
      tbody.innerHTML = q.items
        .map((it, idx) => {
          const isFlat = it.mode === 'flat';
          const amt = isFlat ? toNum(it.amount) : round2(toNum(it.qty) * toNum(it.rate));
          return `<tr>
            <td class="st-sr">${idx + 1}</td>
            <td class="st-part">${escapeHtml(it.name || 'Item')}</td>
            <td class="st-qty">${isFlat ? '—' : formatQty(it.qty)}</td>
            <td class="st-rate">${isFlat ? '—' : formatRate(it.rate)}</td>
            <td class="st-amt">${formatINR(amt)}</td>
          </tr>`;
        })
        .join('');
    }

    // Table footer (matching exact reference styling!)
    const footRows = [];
    const hasExtras = totals.discount > 0 || q.gstEnabled;
    if (hasExtras) {
      footRows.push(`<tr class="sub-row">
        <td colspan="4" style="text-align:right;font-weight:600;">Subtotal:</td>
        <td class="st-amt">${formatINR(totals.subtotal)}</td>
      </tr>`);
      if (totals.discount > 0) {
        footRows.push(`<tr class="sub-row">
          <td colspan="4" style="text-align:right;">Less: Discount</td>
          <td class="st-amt">- ${formatINR(totals.discount)}</td>
        </tr>`);
      }
      if (q.gstEnabled) {
        const half = round2(totals.gstRate / 2);
        footRows.push(`<tr class="sub-row">
          <td colspan="4" style="text-align:right;">CGST @ ${half}%</td>
          <td class="st-amt">${formatINR(totals.cgst)}</td>
        </tr>`);
        footRows.push(`<tr class="sub-row">
          <td colspan="4" style="text-align:right;">SGST @ ${half}%</td>
          <td class="st-amt">${formatINR(totals.sgst)}</td>
        </tr>`);
      }
    }

    footRows.push(`<tr class="total-row">
      <td colspan="3" style="text-align:left;">Total Amount:</td>
      <td colspan="2" class="st-amt">₹ ${formatINR(totals.grandTotal)}</td>
    </tr>`);

    footRows.push(`<tr class="words-row">
      <td colspan="5">Amount in words: ${escapeHtml(numberToWordsIndian(totals.grandTotal))}</td>
    </tr>`);

    el('sheetTableFoot').innerHTML = footRows.join('');

    // Optional Measurement Attachment
    const mBox = el('sheetMeasurementsBox');
    if (q.includeMeasuresOnSheet && calc.validRows > 0) {
      const unitSym = q.unit === 'mm' ? 'mm' : q.unit === 'ft' ? 'ft' : '"';
      el('sheetMeasureBody').innerHTML = q.measurements
        .map((m, i) => {
          const rc = calc.rowCalcs[i];
          if (!rc.valid) return '';
          return `<tr>
            <td>${escapeHtml(m.label || `Item ${i + 1}`)}</td>
            <td class="num">${formatQty(m.width)}${unitSym} × ${formatQty(m.height)}${unitSym}</td>
            <td class="num">${Math.floor(toNum(m.qty))}</td>
            <td class="num">${formatQty(rc.sqft)}</td>
          </tr>`;
        })
        .join('') +
        `<tr style="font-weight:700;background:#f0f4f7;">
          <td colspan="2">Total</td>
          <td class="num">${calc.totalShutters}</td>
          <td class="num">${formatQty(calc.rawGlassSqft)} sq.ft.</td>
        </tr>`;
      mBox.hidden = false;
    } else {
      mBox.hidden = true;
    }

    // Optional Terms & Signature
    if (q.showTerms && q.terms && q.terms.trim()) {
      el('sheetTermsText').textContent = q.terms.trim();
      el('sheetTermsBox').hidden = false;
    } else {
      el('sheetTermsBox').hidden = true;
    }

    el('sheetSignatureRow').hidden = !q.showSignature;

    // Status pill
    const pill = el('quoteStatusPill');
    if (q.id) {
      pill.textContent = 'Saved';
      pill.classList.add('saved');
    } else {
      pill.textContent = 'Draft';
      pill.classList.remove('saved');
    }
  }

  function syncFormInputsFromState() {
    const q = state.quote;
    el('customerName').value = q.customerName || '';
    el('customerPhone').value = q.customerPhone || '';
    el('quoteNo').value = q.quoteNo || '';
    el('quoteDate').value = q.quoteDate || todayIso();
    el('customerAddress').value = q.customerAddress || '';
    el('autoSyncToggle').checked = Boolean(q.autoSync);
    el('includeMeasuresOnSheet').checked = Boolean(q.includeMeasuresOnSheet);
    el('discountAmount').value = q.discount ? q.discount : '';
    el('gstEnabled').checked = Boolean(q.gstEnabled);
    el('gstRate').value = String(q.gstRate || 18);
    el('gstControls').style.opacity = q.gstEnabled ? '1' : '0.45';
    el('gstRate').disabled = !q.gstEnabled;
    el('showTerms').checked = Boolean(q.showTerms);
    el('termsFieldWrap').hidden = !q.showTerms;
    el('showSignature').checked = Boolean(q.showSignature);
    el('quoteTerms').value = q.terms || '';
  }

  function refreshAll() {
    renderBranding();
    syncFormInputsFromState();
    applyAutoMeasurements(false);
    renderMeasurements();
    renderItemsEditor();
    renderSheet();
    renderHistoryBadge();
    saveDraft();
  }

  function refreshLiveOnly() {
    applyAutoMeasurements(false);
    renderMeasurements();
    renderItemsEditor();
    renderSheet();
    saveDraft();
  }

  // ==================== HISTORY ====================
  function renderHistoryBadge() {
    el('historyCountBadge').textContent = String(state.history.length);
  }

  function renderHistory() {
    const q = (el('historySearch').value || '').trim().toLowerCase();
    const filter = state.historyFilter || 'all';
    const list = state.history.filter((h) => {
      const cid = h.companyId || 'diya_enterprise';
      if (filter !== 'all' && cid !== filter) return false;
      if (!q) return true;
      return (
        (h.customerName || '').toLowerCase().includes(q) ||
        (h.quoteNo || '').toLowerCase().includes(q) ||
        (h.customerPhone || '').toLowerCase().includes(q)
      );
    });

    el('historyStats').textContent = `${list.length} of ${state.history.length} saved`;
    const container = el('historyList');

    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">
        <p style="margin:0 0 8px;font-weight:600;color:#2f3e4c;">${q || filter !== 'all' ? 'No matching quotations found.' : 'No saved quotations yet.'}</p>
        <p style="margin:0;font-size:12.5px;">Click <strong>Save</strong> on any quotation to store it here for quick lookup, edits, or repeat orders.</p>
      </div>`;
      return;
    }

    container.innerHTML = list
      .map((item) => {
        const totals = computeTotals(item);
        const cid = item.companyId || 'diya_enterprise';
        const comp = getCompany(state.settings, cid);
        const compLabel = [comp.businessLine1, comp.businessLine2].filter(Boolean).join(' ') || 'Diya Enterprise';
        const tagClass = cid === 'diya_interior' ? 'history-company-tag is-interior' : 'history-company-tag';
        return `<div class="history-card" data-hid="${escapeHtml(item.id)}">
          <div class="history-card-main">
            <span class="history-customer">${escapeHtml(item.customerName || 'Unnamed Customer')}<span class="${tagClass}">${escapeHtml(compLabel)}</span></span>
            <span class="history-meta">
              ${item.quoteNo ? `#${escapeHtml(item.quoteNo)} · ` : ''}${formatDateDisplay(item.quoteDate)} · ${item.items.length} item${item.items.length === 1 ? '' : 's'}${item.customerPhone ? ` · ${escapeHtml(item.customerPhone)}` : ''}
            </span>
          </div>
          <div class="history-card-right">
            <span class="history-total">₹ ${formatINR(totals.grandTotal)}</span>
            <div class="history-actions">
              <button type="button" class="btn btn-outline btn-sm h-open">Open</button>
              <button type="button" class="btn btn-ghost btn-sm h-dup" title="Duplicate as new quotation">Copy</button>
              <button type="button" class="btn btn-ghost btn-sm h-del" style="color:var(--danger)" title="Delete">Delete</button>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }

  function saveCurrentQuotation() {
    if (!state.quote.customerName.trim()) {
      showToast('Please enter a Customer Name before saving', 'error');
      el('customerName').focus();
      return;
    }
    const comp = getActiveCompany(state.settings);
    state.quote.companyId = comp.id;
    if (!state.quote.quoteNo.trim()) {
      state.quote.quoteNo = formatQuoteNumber(state.settings, comp.id);
      comp.nextSeq = (parseInt(comp.nextSeq, 10) || 1) + 1;
      saveSettingsToStorage(state.settings);
      el('quoteNo').value = state.quote.quoteNo;
    }

    const now = new Date().toISOString();
    if (!state.quote.id) {
      state.quote.id = 'q_' + Date.now().toString(36);
    }
    state.quote.savedAt = now;

    const copy = JSON.parse(JSON.stringify(state.quote));
    const idx = state.history.findIndex((h) => h.id === copy.id);
    if (idx >= 0) state.history[idx] = copy;
    else state.history.unshift(copy);

    saveHistoryToStorage(state.history);
    renderHistoryBadge();
    renderSheet();
    saveDraft();
    showToast(`Saved quotation for ${copy.customerName} (${comp.businessLine1} ${comp.businessLine2})`, 'success');
  }

  // ==================== SETTINGS ====================
  function populateCompanyFieldsInSettings(companyId) {
    state.editingCompanyId = companyId || state.settings.activeCompanyId || 'diya_enterprise';
    const comp = getCompany(state.settings, state.editingCompanyId);
    document.querySelectorAll('.company-pill[data-edit-company]').forEach((b) => {
      b.classList.toggle('active', b.dataset.editCompany === state.editingCompanyId);
    });
    el('setBizLine1').value = comp.businessLine1 || '';
    el('setBizLine2').value = comp.businessLine2 || '';
    el('setAddress').value = comp.address || '';
    el('setPhone').value = comp.phone || '';
    el('setGstin').value = comp.gstin || '';
    el('setQuotePrefix').value = comp.quotePrefix || '';
    el('setNextSeq').value = comp.nextSeq || 1;
    if (comp.customLogoDataUrl) {
      el('settingsLogoPreview').innerHTML = `<img src="${escapeHtml(comp.customLogoDataUrl)}" alt="Logo preview" />`;
    } else {
      el('settingsLogoPreview').innerHTML = getDefaultLogoSvg('', comp.id);
    }
  }

  function populateSettingsForm() {
    const s = state.settings;
    populateCompanyFieldsInSettings(state.editingCompanyId || s.activeCompanyId || 'diya_enterprise');

    el('ruleProfileCharge').value = s.rules.profileCharge || 'bars';
    el('ruleBarLength').value = s.rules.barLengthFt || 12;
    el('ruleWastage').value = s.rules.wastagePct ?? 5;
    el('ruleGlassRounding').value = s.rules.glassRounding || 'ceil';
    el('ruleHingesPerShutter').value = s.rules.hingesPerShutter ?? 2;
    el('ruleTallHeightIn').value = s.rules.tallHeightIn ?? 48;
    el('ruleConnectorsPerShutter').value = s.rules.connectorsPerShutter ?? 2;
    el('ruleLabourMode').value = s.rules.labourMode || 'hinges';

    el('defaultRatesBody').innerHTML = s.defaultItems
      .map((it, i) => {
        const opts = AUTO_LINK_OPTIONS.filter((o) => o.value !== 'flat' && o.value !== 'manual')
          .map((o) => `<option value="${o.value}" ${it.mode === o.value ? 'selected' : ''}>${o.label}</option>`)
          .join('');
        const isFlat = it.mode === 'flat';
        return `<tr data-idx="${i}">
          <td><input type="text" class="def-name" value="${escapeHtml(it.name)}" /></td>
          <td>
            <select class="def-link">
              <option value="manual" ${it.mode === 'manual' ? 'selected' : ''}>Manual</option>
              ${opts}
              <option value="flat" ${isFlat ? 'selected' : ''}>Flat (—)</option>
            </select>
          </td>
          <td><input type="number" class="num-input def-rate" min="0" step="any" value="${escapeHtml(isFlat ? it.amount : it.rate)}" /></td>
          <td style="text-align:center;font-size:12px;color:var(--text-muted);">${isFlat ? 'Flat ₹' : 'Per Unit'}</td>
        </tr>`;
      })
      .join('');
  }

  function saveSettingsFromForm() {
    const s = state.settings;
    const comp = getCompany(s, state.editingCompanyId || s.activeCompanyId);
    comp.businessLine1 = el('setBizLine1').value.trim() || 'Diya';
    comp.businessLine2 = el('setBizLine2').value.trim();
    comp.address = el('setAddress').value.trim();
    comp.phone = el('setPhone').value.trim();
    comp.gstin = el('setGstin').value.trim();
    comp.quotePrefix = el('setQuotePrefix').value;
    comp.nextSeq = Math.max(1, parseInt(el('setNextSeq').value, 10) || 1);

    s.rules = {
      profileCharge: el('ruleProfileCharge').value,
      barLengthFt: Math.max(1, toNum(el('ruleBarLength').value) || 12),
      wastagePct: Math.max(0, toNum(el('ruleWastage').value)),
      glassRounding: el('ruleGlassRounding').value,
      hingesPerShutter: Math.max(0, parseInt(el('ruleHingesPerShutter').value, 10) || 0),
      tallHeightIn: Math.max(0, toNum(el('ruleTallHeightIn').value)),
      connectorsPerShutter: Math.max(0, parseInt(el('ruleConnectorsPerShutter').value, 10) || 0),
      labourMode: el('ruleLabourMode').value,
    };

    const rows = document.querySelectorAll('#defaultRatesBody tr');
    s.defaultItems = Array.from(rows).map((tr) => {
      const name = tr.querySelector('.def-name').value.trim() || 'Item';
      const mode = tr.querySelector('.def-link').value;
      const val = toNum(tr.querySelector('.def-rate').value);
      return {
        name,
        mode,
        rate: mode === 'flat' ? 0 : val,
        amount: mode === 'flat' ? val : 0,
      };
    });

    saveSettingsToStorage(s);
    refreshAll();
    showToast(`Saved ${comp.businessLine1} ${comp.businessLine2} settings & rates!`, 'success');
  }

  // ==================== SHARE / EXPORT ====================
  function buildShareText() {
    const comp = getActiveCompany(state.settings);
    const q = state.quote;
    const biz = [comp.businessLine1, comp.businessLine2].filter(Boolean).join(' ');
    const totals = computeTotals(q);
    const lines = [];
    lines.push(`*${biz}*`);
    if (comp.phone) lines.push(`Phone: ${comp.phone}`);
    lines.push(`━━━━━━━━━━━━━━`);
    lines.push(`*QUOTATION*`);
    if (q.customerName) lines.push(`Customer: *${q.customerName}*`);
    if (q.quoteNo) lines.push(`Quote No.: ${q.quoteNo}`);
    if (q.quoteDate) lines.push(`Date: ${formatDateDisplay(q.quoteDate)}`);
    lines.push(``);

    q.items.forEach((it, idx) => {
      if (it.mode === 'flat') {
        lines.push(`${idx + 1}. ${it.name}: *₹ ${formatINR(it.amount)}*`);
      } else {
        const amt = round2(toNum(it.qty) * toNum(it.rate));
        lines.push(`${idx + 1}. ${it.name} (${formatQty(it.qty)} × ₹${formatRate(it.rate)}): *₹ ${formatINR(amt)}*`);
      }
    });

    lines.push(`━━━━━━━━━━━━━━`);
    if (totals.discount > 0) lines.push(`Discount: -₹ ${formatINR(totals.discount)}`);
    if (q.gstEnabled) lines.push(`GST (${totals.gstRate}%): ₹ ${formatINR(totals.gstAmount)}`);
    lines.push(`*Total Amount: ₹ ${formatINR(totals.grandTotal)}*`);
    lines.push(`(${numberToWordsIndian(totals.grandTotal)})`);
    return lines.join('\n');
  }

  function openWhatsApp() {
    const text = buildShareText();
    let phone = (state.quote.customerPhone || '').replace(/\D/g, '');
    if (phone.length === 10) phone = '91' + phone;
    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  }

  async function copyShareText() {
    const text = buildShareText().replace(/\*/g, '');
    try {
      await navigator.clipboard.writeText(text);
      showToast('Quotation summary copied!', 'success');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Quotation summary copied!', 'success');
    }
  }

  // Offline crisp Canvas PNG generator (matches reference image exactly!)
  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  async function downloadQuotationPNG() {
    const q = state.quote;
    const comp = getActiveCompany(state.settings);
    const totals = computeTotals(q);
    const calc = computeMeasurements(q, state.settings.rules);

    const W = 1240;
    const PAD = 78;
    const CW = W - PAD * 2;
    const rowH = 58;
    const hasExtras = totals.discount > 0 || q.gstEnabled;
    const extraRowsCount = (hasExtras ? 1 : 0) + (totals.discount > 0 ? 1 : 0) + (q.gstEnabled ? 2 : 0);
    const showMeas = q.includeMeasuresOnSheet && calc.validRows > 0;
    const validMeasCount = showMeas ? calc.rowCalcs.filter((r) => r.valid).length : 0;

    // Pre-estimate height dynamically
    let H = 560 + Math.max(1, q.items.length) * rowH + extraRowsCount * 46 + 150;
    if (showMeas) H += 100 + validMeasCount * 38;
    if (q.showTerms && q.terms.trim()) H += 95;
    if (q.showSignature) H += 130;
    H = Math.max(1500, H);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background white + top slate bar
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#b6c2cc';
    ctx.fillRect(0, 0, W, 24);

    let y = 78;

    // Logo block
    if (comp.customLogoDataUrl) {
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxH = 140;
          const scale = Math.min(maxH / img.height, 460 / img.width);
          const dw = img.width * scale;
          const dh = img.height * scale;
          ctx.drawImage(img, (W - dw) / 2, y, dw, dh);
          y += dh + 26;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = comp.customLogoDataUrl;
      });
    } else {
      const line1 = comp.businessLine1 || 'Diya';
      const line2 = comp.businessLine2 || 'Enterprise';
      ctx.font = '800 72px Inter, Arial, sans-serif';
      const w1 = ctx.measureText(line1).width;
      ctx.font = '400 56px Inter, Arial, sans-serif';
      const w2 = ctx.measureText(line2).width;
      const logoW = 128;
      const gap = 24;
      const totalBlockW = logoW + gap + Math.max(w1, w2);
      const sx = (W - totalBlockW) / 2;

      // Draw SVG vector logo via Blob image
      const svgStr = getDefaultLogoSvg('', comp.id);
      const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, sx, y, 124, 132);
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        img.src = url;
      });

      ctx.textAlign = 'left';
      ctx.fillStyle = '#2e3e4c';
      ctx.font = '800 72px Inter, Arial, sans-serif';
      ctx.fillText(line1, sx + logoW + gap, y + 66);
      ctx.font = '400 56px Inter, Arial, sans-serif';
      ctx.fillText(line2, sx + logoW + gap, y + 124);
      y += 162;
    }

    // Address & Phone
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1c242c';
    ctx.font = '400 24px Inter, Arial, sans-serif';
    if (comp.address) {
      ctx.fillText(comp.address, W / 2, y);
      y += 34;
    }
    if (comp.phone) {
      ctx.fillText(`Phone: ${comp.phone}`, W / 2, y);
      y += 32;
    }
    if (comp.gstin && comp.gstin.trim()) {
      ctx.font = '600 22px Inter, Arial, sans-serif';
      ctx.fillStyle = '#364552';
      ctx.fillText(`GSTIN: ${comp.gstin.trim()}`, W / 2, y);
      y += 30;
    }

    // Divider
    y += 18;
    ctx.strokeStyle = '#aeb6bd';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(W - PAD, y);
    ctx.stroke();

    // Title
    y += 66;
    ctx.fillStyle = '#0b0f14';
    ctx.font = '800 44px Inter, Arial, sans-serif';
    ctx.fillText('QUOTATION', W / 2, y);

    // Meta box
    y += 42;
    const metaH = 122;
    ctx.strokeStyle = '#c4ccd4';
    ctx.lineWidth = 2;
    ctx.strokeRect(PAD, y, CW, metaH);
    ctx.beginPath();
    ctx.moveTo(PAD, y + metaH / 2);
    ctx.lineTo(W - PAD, y + metaH / 2);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#111820';
    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.fillText('Name / Customer: ', PAD + 22, y + 39);
    const lblW = ctx.measureText('Name / Customer: ').width;
    ctx.font = '400 24px Inter, Arial, sans-serif';
    ctx.fillText(q.customerName || '—', PAD + 22 + lblW, y + 39);

    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.fillText('Quotation No.: ', PAD + 22, y + 99);
    const qLblW = ctx.measureText('Quotation No.: ').width;
    ctx.font = '400 24px Inter, Arial, sans-serif';
    ctx.fillText(q.quoteNo || '', PAD + 22 + qLblW, y + 99);

    const dateStr = formatDateDisplay(q.quoteDate);
    ctx.textAlign = 'right';
    ctx.font = '400 24px Inter, Arial, sans-serif';
    const dValW = ctx.measureText(dateStr).width;
    ctx.fillText(dateStr, W - PAD - 22, y + 99);
    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.fillText('Date: ', W - PAD - 22 - dValW - 4, y + 99);

    // Table outer frame
    y += metaH + 34;
    const colWidths = [110, CW - 110 - 115 - 175 - 210, 115, 175, 210];
    const colX = [PAD];
    for (let i = 0; i < colWidths.length; i++) colX.push(colX[i] + colWidths[i]);

    const tableTop = y;

    // Header row
    ctx.fillStyle = '#e9eef2';
    ctx.fillRect(PAD, y, CW, 58);
    ctx.fillStyle = '#0c1218';
    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sr. No.', colX[0] + colWidths[0] / 2, y + 37);
    ctx.textAlign = 'left';
    ctx.fillText('Particulars', colX[1] + 20, y + 37);
    ctx.textAlign = 'center';
    ctx.fillText('Qty.', colX[2] + colWidths[2] / 2, y + 37);
    ctx.textAlign = 'right';
    ctx.fillText('Rate', colX[4] - 20, y + 37);
    ctx.fillText('Amount', colX[5] - 20, y + 37);
    y += 58;

    // Helper horizontal line
    const hLine = (yy) => {
      ctx.strokeStyle = '#c4ccd4';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(PAD, yy);
      ctx.lineTo(W - PAD, yy);
      ctx.stroke();
    };
    hLine(y);

    // Items
    q.items.forEach((it, idx) => {
      const isFlat = it.mode === 'flat';
      const amt = isFlat ? toNum(it.amount) : round2(toNum(it.qty) * toNum(it.rate));
      ctx.fillStyle = '#111820';
      ctx.font = '400 24px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(idx + 1), colX[0] + colWidths[0] / 2, y + 37);
      ctx.textAlign = 'left';
      ctx.fillText(it.name || 'Item', colX[1] + 20, y + 37, colWidths[1] - 32);
      ctx.textAlign = 'center';
      ctx.fillText(isFlat ? '—' : formatQty(it.qty), colX[2] + colWidths[2] / 2, y + 37);
      ctx.textAlign = 'right';
      ctx.fillText(isFlat ? '—' : formatRate(it.rate), colX[4] - 20, y + 37);
      ctx.fillText(formatINR(amt), colX[5] - 20, y + 37);
      y += rowH;
      hLine(y);
    });

    const itemsEndY = y;

    // Vertical borders for items table
    ctx.strokeStyle = '#c4ccd4';
    ctx.lineWidth = 1.5;
    for (let i = 1; i < colX.length - 1; i++) {
      ctx.beginPath();
      ctx.moveTo(colX[i], tableTop);
      ctx.lineTo(colX[i], itemsEndY);
      ctx.stroke();
    }

    // Extras rows
    const drawSubRow = (label, val) => {
      ctx.fillStyle = '#f8fafb';
      ctx.fillRect(PAD, y, CW, 48);
      ctx.fillStyle = '#2c3a46';
      ctx.font = '500 22px Inter, Arial, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(label, colX[4] - 20, y + 31);
      ctx.fillText(val, colX[5] - 20, y + 31);
      y += 48;
      hLine(y);
    };
    if (hasExtras) {
      drawSubRow('Subtotal:', formatINR(totals.subtotal));
      if (totals.discount > 0) drawSubRow('Less: Discount:', `- ${formatINR(totals.discount)}`);
      if (q.gstEnabled) {
        const half = round2(totals.gstRate / 2);
        drawSubRow(`CGST @ ${half}%:`, formatINR(totals.cgst));
        drawSubRow(`SGST @ ${half}%:`, formatINR(totals.sgst));
      }
    }

    // Total row
    ctx.fillStyle = '#edf1f4';
    ctx.fillRect(PAD, y, CW, 64);
    ctx.fillStyle = '#0a0f14';
    ctx.font = '700 28px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Total Amount:', PAD + 22, y + 42);
    ctx.textAlign = 'right';
    ctx.fillText(`₹ ${formatINR(totals.grandTotal)}`, W - PAD - 20, y + 42);
    y += 64;
    hLine(y);

    // Words row
    ctx.font = '400 23px Inter, Arial, sans-serif';
    const wordLines = wrapCanvasText(ctx, `Amount in words: ${numberToWordsIndian(totals.grandTotal)}`, CW - 44);
    const wordsH = 26 + wordLines.length * 34;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(PAD, y, CW, wordsH);
    ctx.fillStyle = '#161d24';
    ctx.textAlign = 'left';
    wordLines.forEach((wl, i) => {
      ctx.fillText(wl, PAD + 22, y + 38 + i * 34);
    });
    y += wordsH;

    // Outer double border around table
    ctx.strokeStyle = '#aeb6be';
    ctx.lineWidth = 2;
    ctx.strokeRect(PAD - 4, tableTop - 4, CW + 8, y - tableTop + 8);
    ctx.strokeStyle = '#c4ccd4';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(PAD, tableTop, CW, y - tableTop);

    // Optional measurement details on PNG
    if (showMeas) {
      y += 40;
      ctx.fillStyle = '#2e3e4c';
      ctx.font = '700 20px Inter, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('MEASUREMENT DETAILS', PAD, y);
      y += 14;
      const unitSym = q.unit === 'mm' ? 'mm' : q.unit === 'ft' ? 'ft' : '"';
      ctx.font = '400 20px Inter, Arial, sans-serif';
      q.measurements.forEach((m, i) => {
        const rc = calc.rowCalcs[i];
        if (!rc.valid) return;
        y += 32;
        ctx.fillStyle = '#25313c';
        ctx.textAlign = 'left';
        ctx.fillText(m.label || `Item ${i + 1}`, PAD, y);
        ctx.textAlign = 'right';
        ctx.fillText(`${formatQty(m.width)}${unitSym} × ${formatQty(m.height)}${unitSym}   |   Qty: ${Math.floor(toNum(m.qty))}   |   ${formatQty(rc.sqft)} sq.ft.`, W - PAD, y);
      });
    }

    // Optional terms
    if (q.showTerms && q.terms.trim()) {
      y += 46;
      ctx.fillStyle = '#2b3742';
      ctx.font = '700 20px Inter, Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Terms & Notes:', PAD, y);
      ctx.font = '400 20px Inter, Arial, sans-serif';
      const tLines = wrapCanvasText(ctx, q.terms.trim(), CW);
      tLines.forEach((tl, i) => ctx.fillText(tl, PAD, y + 30 + i * 28));
      y += 30 + tLines.length * 28;
    }

    // Optional signature
    if (q.showSignature) {
      y += 88;
      ctx.strokeStyle = '#7d8994';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(PAD, y);
      ctx.lineTo(PAD + 280, y);
      ctx.moveTo(W - PAD - 280, y);
      ctx.lineTo(W - PAD, y);
      ctx.stroke();

      ctx.fillStyle = '#1f2b36';
      ctx.font = '700 21px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`For, ${[comp.businessLine1, comp.businessLine2].filter(Boolean).join(' ')}`, W - PAD - 140, y - 48);

      ctx.fillStyle = '#313f4c';
      ctx.font = '400 20px Inter, Arial, sans-serif';
      ctx.fillText('Customer Signature', PAD + 140, y + 28);
      ctx.fillText('Authorized Signatory', W - PAD - 140, y + 28);
    }

    const safeComp = ([comp.businessLine1, comp.businessLine2].filter(Boolean).join('_') || 'Diya').replace(/[^a-zA-Z0-9_-]+/g, '_');
    const safeName = (q.customerName || 'Quotation').replace(/[^a-zA-Z0-9_-]+/g, '_');
    const safeDate = (q.quoteDate || todayIso()).split('-').reverse().join('-');
    const link = document.createElement('a');
    link.download = `${safeComp}_Quotation_${safeName}_${safeDate}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('High-res quotation image downloaded!', 'success');
  }

  // ==================== NAVIGATION & EVENTS ====================
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === viewName);
    });
    el('viewBuilder').classList.toggle('active', viewName === 'builder');
    el('viewHistory').classList.toggle('active', viewName === 'history');
    el('viewSettings').classList.toggle('active', viewName === 'settings');
    el('mobileSwitch').style.display = viewName === 'builder' ? '' : 'none';

    if (viewName === 'history') renderHistory();
    if (viewName === 'settings') populateSettingsForm();
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Mobile pane toggle
  document.querySelectorAll('.mobile-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pane = btn.dataset.pane;
      el('workspaceGrid').dataset.mobilePane = pane;
      document.querySelectorAll('.mobile-switch-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // Customer inputs
  ['customerName', 'customerPhone', 'quoteNo', 'quoteDate', 'customerAddress'].forEach((id) => {
    el(id).addEventListener('input', (e) => {
      state.quote[id] = e.target.value;
      renderSheet();
      saveDraft();
    });
  });

  el('btnAutoQuoteNo').addEventListener('click', () => {
    state.quote.quoteNo = formatQuoteNumber(state.settings);
    el('quoteNo').value = state.quote.quoteNo;
    renderSheet();
    saveDraft();
    showToast(`Set quotation number to ${state.quote.quoteNo}`);
  });

  // Auto-sync toggle
  el('autoSyncToggle').addEventListener('change', (e) => {
    state.quote.autoSync = e.target.checked;
    refreshLiveOnly();
  });

  // Unit switch with automatic value conversion
  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const newUnit = btn.dataset.unit;
      const oldUnit = state.quote.unit;
      if (newUnit === oldUnit) return;
      state.quote.measurements.forEach((m) => {
        m.width = convertUnitValue(m.width, oldUnit, newUnit);
        m.height = convertUnitValue(m.height, oldUnit, newUnit);
      });
      state.quote.unit = newUnit;
      refreshLiveOnly();
    });
  });

  // Measurement rows events
  el('btnAddMeasurement').addEventListener('click', () => {
    const n = state.quote.measurements.length + 1;
    state.quote.measurements.push({ id: makeId(), label: `Shutter ${n}`, width: '', height: '', qty: 1 });
    renderMeasurements();
    saveDraft();
    const lastInput = el('measureBody').querySelector('tr:last-child input[data-field="width"]');
    if (lastInput) lastInput.focus();
  });

  el('btnLoadSampleSizes').addEventListener('click', () => {
    state.quote.unit = 'in';
    state.quote.measurements = [
      { id: makeId(), label: 'Upper Kitchen Cabinet', width: 18, height: 30, qty: 2 },
      { id: makeId(), label: 'Tall Glass Shutter', width: 20, height: 54, qty: 2 },
    ];
    // Link standard items to auto calculation
    state.quote.items.forEach((it) => {
      const low = (it.name || '').toLowerCase();
      if (low.includes('profile')) it.mode = 'auto_profile';
      else if (low.includes('hing')) it.mode = 'auto_hinges';
      else if (low.includes('connector')) it.mode = 'auto_connectors';
      else if (low.includes('glass')) it.mode = 'auto_glass';
      else if (low.includes('labo')) it.mode = 'auto_labour';
    });
    state.quote.autoSync = true;
    el('autoSyncToggle').checked = true;
    applyAutoMeasurements(true);
    refreshLiveOnly();
    showToast('Sample sizes loaded & auto-calculated!', 'success');
  });

  el('btnClearSizes').addEventListener('click', () => {
    state.quote.measurements = [];
    renderMeasurements();
    renderSheet();
    saveDraft();
  });

  el('btnApplyMeasurements').addEventListener('click', () => {
    const calc = applyAutoMeasurements(true);
    if (calc.validRows > 0) {
      // Ensure standard items are linked if none are currently linked
      const hasLinked = state.quote.items.some((it) => it.mode.startsWith('auto_'));
      if (!hasLinked) {
        state.quote.items.forEach((it) => {
          const low = (it.name || '').toLowerCase();
          if (low.includes('profile')) it.mode = 'auto_profile';
          else if (low.includes('hing')) it.mode = 'auto_hinges';
          else if (low.includes('connector')) it.mode = 'auto_connectors';
          else if (low.includes('glass')) it.mode = 'auto_glass';
          else if (low.includes('labo')) it.mode = 'auto_labour';
        });
        applyAutoMeasurements(true);
      }
      renderItemsEditor();
      renderSheet();
      saveDraft();
      showToast(`Applied sizes: ${calc.profileBars} bars, ${calc.glassSqft} sq.ft. glass`, 'success');
    }
  });

  el('measureBody').addEventListener('input', (e) => {
    const tr = e.target.closest('tr');
    if (!tr) return;
    const m = state.quote.measurements.find((r) => r.id === tr.dataset.mid);
    if (!m) return;
    const field = e.target.dataset.field;
    if (!field) return;
    m[field] = e.target.value;

    // Update row calculation live without losing input focus!
    const calc = computeMeasurements(state.quote, state.settings.rules);
    const idx = state.quote.measurements.indexOf(m);
    const rc = calc.rowCalcs[idx];
    const calcCells = tr.querySelectorAll('.col-calc');
    if (calcCells.length >= 2) {
      calcCells[0].textContent = rc.valid ? formatQty(rc.sqft) : '—';
      calcCells[1].textContent = rc.valid ? formatQty(rc.rft) : '—';
    }
    el('sumShutters').textContent = `${calc.totalShutters}`;
    el('sumGlassSqft').textContent = `${formatQty(calc.glassSqft)} sq.ft.`;
    el('sumProfileRft').textContent = `${formatQty(calc.totalRftWithWastage)} rft`;
    el('sumProfileBars').textContent = `${calc.profileBars} bar${calc.profileBars === 1 ? '' : 's'} (${calc.barLengthFt}ft)`;
    el('sumHardware').textContent = `${calc.totalHinges} / ${calc.totalConnectors}`;
    const profileModeTxt =
      state.settings.rules.profileCharge === 'rft'
        ? `charging per Rft`
        : `${calc.barLengthFt} ft bars`;
    el('measureRuleNote').textContent =
      calc.validRows > 0
        ? `Includes ${calc.wastagePct}% profile wastage (${formatQty(calc.totalPerimeterRft)} net → ${formatQty(calc.totalRftWithWastage)} rft, ${profileModeTxt}). Glass raw: ${formatQty(calc.rawGlassSqft)} sq.ft. Change formulas anytime in Rates & Setup.`
        : '';

    if (state.quote.autoSync) {
      applyAutoMeasurements(false);
      renderItemsEditor();
    }
    renderSheet();
    saveDraft();
  });

  el('measureBody').addEventListener('click', (e) => {
    const delBtn = e.target.closest('.m-del');
    if (!delBtn) return;
    const tr = delBtn.closest('tr');
    state.quote.measurements = state.quote.measurements.filter((r) => r.id !== tr.dataset.mid);
    refreshLiveOnly();
  });

  // Quick preset buttons
  el('presetBar').addEventListener('click', (e) => {
    const chip = e.target.closest('.preset-chip');
    if (!chip) return;
    const preset = QUICK_PRESETS[chip.dataset.preset];
    if (!preset) return;
    state.quote.items.push({
      id: makeId(),
      name: preset.name,
      qty: preset.mode === 'flat' ? 0 : 1,
      rate: preset.mode === 'flat' ? 0 : preset.rate,
      amount: preset.mode === 'flat' ? preset.amount || 0 : preset.rate,
      mode: preset.mode,
    });
    refreshLiveOnly();
    showToast(`Added ${preset.name}`);
  });

  // Add item buttons
  el('btnAddItem').addEventListener('click', () => {
    state.quote.items.push({ id: makeId(), name: '', qty: 1, rate: 0, amount: 0, mode: 'manual' });
    renderItemsEditor();
    renderSheet();
    saveDraft();
    const input = el('itemsList').querySelector('.item-card:last-child .item-name-input');
    if (input) input.focus();
  });

  el('btnAddFlatItem').addEventListener('click', () => {
    state.quote.items.push({ id: makeId(), name: 'Extra Charge', qty: 0, rate: 0, amount: 0, mode: 'flat' });
    renderItemsEditor();
    renderSheet();
    saveDraft();
    const input = el('itemsList').querySelector('.item-card:last-child .item-name-input');
    if (input) input.focus();
  });

  el('btnResetDefaultItems').addEventListener('click', () => {
    askConfirm(
      'Reset to Default Items?',
      'This will replace the current quotation items with your default items from Rates & Setup.',
      'Reset Items',
      () => {
        state.quote.items = state.settings.defaultItems.map((it) => ({
          id: makeId(),
          name: it.name,
          qty: 0,
          rate: Number(it.rate) || 0,
          amount: it.mode === 'flat' ? Number(it.amount) || 0 : 0,
          mode: it.mode,
        }));
        applyAutoMeasurements(false);
        refreshLiveOnly();
        showToast('Items reset to defaults');
      }
    );
  });

  // ==================== SEARCHABLE ITEM DROPDOWN ====================
  function getFullCatalog() {
    const merged = [...ITEM_CATALOG];
    const seen = new Set(merged.map((c) => c.name.toLowerCase()));
    (state.settings.defaultItems || []).forEach((it) => {
      const key = (it.name || '').trim().toLowerCase();
      if (key && !seen.has(key)) {
        seen.add(key);
        merged.unshift({
          category: 'My Defaults',
          name: it.name,
          rate: toNum(it.rate),
          amount: toNum(it.amount),
          unit: it.mode === 'flat' ? 'flat' : 'unit',
          mode: it.mode,
        });
      }
    });
    return merged;
  }

  function closeAllComboMenus(exceptMenu = null) {
    document.querySelectorAll('.combo-menu').forEach((menu) => {
      if (menu !== exceptMenu) {
        menu.hidden = true;
        const inp = menu.parentElement?.querySelector('.item-name-input');
        if (inp) inp.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function renderComboMenu(combobox, query = '', showAll = false) {
    const menu = combobox.querySelector('.combo-menu');
    const input = combobox.querySelector('.item-name-input');
    const q = String(query || '').trim().toLowerCase();
    const catalog = getFullCatalog();
    const matches = showAll || !q
      ? catalog
      : catalog.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q) ||
            (c.unit || '').toLowerCase().includes(q)
        );

    const groups = new Map();
    matches.forEach((m) => {
      if (!groups.has(m.category)) groups.set(m.category, []);
      groups.get(m.category).push(m);
    });

    let html = '';
    groups.forEach((items, cat) => {
      html += `<div class="combo-group-label">${escapeHtml(cat)}</div>`;
      items.forEach((it) => {
        const meta =
          it.mode === 'flat'
            ? `Flat ₹${formatRate(it.amount || it.rate)}`
            : `₹${formatRate(it.rate)} / ${it.unit || 'unit'}`;
        html += `<button type="button" class="combo-option" role="option" data-name="${escapeHtml(it.name)}" data-rate="${it.rate || 0}" data-amount="${it.amount || 0}" data-mode="${escapeHtml(it.mode)}">
          <span class="combo-opt-name">${escapeHtml(it.name)}</span>
          <span class="combo-opt-meta">${escapeHtml(meta)}</span>
        </button>`;
      });
    });

    const exactMatch = catalog.some((c) => c.name.toLowerCase() === q);
    if (q && !exactMatch) {
      html += `<div class="combo-custom-hint">Using custom item: <strong>${escapeHtml(query.trim())}</strong></div>`;
    } else if (!html) {
      html = `<div class="combo-custom-hint">No matches found — type any custom item name.</div>`;
    }

    menu.innerHTML = html;
    menu.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    const firstOpt = menu.querySelector('.combo-option');
    if (firstOpt) firstOpt.classList.add('is-active');
  }

  function selectComboOption(card, optBtn) {
    const item = state.quote.items.find((it) => it.id === card.dataset.iid);
    if (!item) return;
    const mode = optBtn.dataset.mode || 'manual';
    item.name = optBtn.dataset.name;
    item.mode = mode;
    if (mode === 'flat') {
      item.rate = 0;
      item.amount = toNum(optBtn.dataset.amount || optBtn.dataset.rate);
    } else {
      item.rate = toNum(optBtn.dataset.rate);
      if (!toNum(item.qty)) item.qty = 1;
      item.amount = round2(toNum(item.qty) * toNum(item.rate));
    }
    closeAllComboMenus();
    applyAutoMeasurements(false);
    refreshLiveOnly();
    showToast(`Selected: ${item.name}`);
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.item-combobox')) {
      closeAllComboMenus();
    }
  });

  // Item card live editing
  el('itemsList').addEventListener('focusin', (e) => {
    if (!e.target.classList.contains('item-name-input')) return;
    const box = e.target.closest('.item-combobox');
    closeAllComboMenus(box.querySelector('.combo-menu'));
    renderComboMenu(box, e.target.value, true);
  });

  el('itemsList').addEventListener('keydown', (e) => {
    if (!e.target.classList.contains('item-name-input')) return;
    const box = e.target.closest('.item-combobox');
    const menu = box.querySelector('.combo-menu');
    if (e.key === 'Escape') {
      closeAllComboMenus();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (menu.hidden) {
        renderComboMenu(box, e.target.value, true);
        return;
      }
      const opts = Array.from(menu.querySelectorAll('.combo-option'));
      if (!opts.length) return;
      e.preventDefault();
      let idx = opts.findIndex((o) => o.classList.contains('is-active'));
      opts.forEach((o) => o.classList.remove('is-active'));
      idx = e.key === 'ArrowDown' ? (idx + 1) % opts.length : (idx - 1 + opts.length) % opts.length;
      opts[idx].classList.add('is-active');
      opts[idx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && !menu.hidden) {
      const active = menu.querySelector('.combo-option.is-active');
      if (active) {
        e.preventDefault();
        selectComboOption(e.target.closest('.item-card'), active);
      }
    }
  });

  el('itemsList').addEventListener('input', (e) => {
    const card = e.target.closest('.item-card');
    if (!card) return;
    const item = state.quote.items.find((it) => it.id === card.dataset.iid);
    if (!item) return;
    const field = e.target.dataset.field;
    if (!field || field === 'mode') return;
    item[field] = e.target.value;
    if (field === 'name') {
      renderComboMenu(e.target.closest('.item-combobox'), e.target.value, false);
    }
    if (item.mode !== 'flat') {
      item.amount = round2(toNum(item.qty) * toNum(item.rate));
      const amtEl = card.querySelector('.item-amount-display');
      if (amtEl) amtEl.textContent = formatINR(item.amount);
    }
    renderSheet();
    saveDraft();
  });

  el('itemsList').addEventListener('change', (e) => {
    const card = e.target.closest('.item-card');
    if (!card) return;
    const item = state.quote.items.find((it) => it.id === card.dataset.iid);
    if (!item) return;
    if (e.target.dataset.field === 'mode') {
      item.mode = e.target.value;
      if (item.mode === 'flat' && !item.amount && item.qty && item.rate) {
        item.amount = round2(toNum(item.qty) * toNum(item.rate));
      }
      refreshLiveOnly();
    }
  });

  el('itemsList').addEventListener('click', (e) => {
    const card = e.target.closest('.item-card');
    if (!card) return;

    const optBtn = e.target.closest('.combo-option');
    if (optBtn) {
      selectComboOption(card, optBtn);
      return;
    }

    const toggleBtn = e.target.closest('.combo-toggle');
    if (toggleBtn) {
      const box = toggleBtn.closest('.item-combobox');
      const menu = box.querySelector('.combo-menu');
      const input = box.querySelector('.item-name-input');
      if (menu.hidden) {
        closeAllComboMenus(menu);
        renderComboMenu(box, '', true);
        input.focus();
      } else {
        closeAllComboMenus();
      }
      return;
    }

    const idx = state.quote.items.findIndex((it) => it.id === card.dataset.iid);
    if (idx < 0) return;

    if (e.target.closest('.item-del')) {
      state.quote.items.splice(idx, 1);
      refreshLiveOnly();
    } else if (e.target.closest('.item-up') && idx > 0) {
      const [moved] = state.quote.items.splice(idx, 1);
      state.quote.items.splice(idx - 1, 0, moved);
      refreshLiveOnly();
    } else if (e.target.closest('.item-down') && idx < state.quote.items.length - 1) {
      const [moved] = state.quote.items.splice(idx, 1);
      state.quote.items.splice(idx + 1, 0, moved);
      refreshLiveOnly();
    }
  });

  // Extras: discount, GST, terms, signature, measure table
  el('discountAmount').addEventListener('input', (e) => {
    state.quote.discount = e.target.value;
    renderSheet();
    saveDraft();
  });
  el('gstEnabled').addEventListener('change', (e) => {
    state.quote.gstEnabled = e.target.checked;
    el('gstRate').disabled = !e.target.checked;
    el('gstControls').style.opacity = e.target.checked ? '1' : '0.45';
    renderSheet();
    saveDraft();
  });
  el('gstRate').addEventListener('change', (e) => {
    state.quote.gstRate = parseFloat(e.target.value) || 18;
    renderSheet();
    saveDraft();
  });
  el('showTerms').addEventListener('change', (e) => {
    state.quote.showTerms = e.target.checked;
    el('termsFieldWrap').hidden = !e.target.checked;
    renderSheet();
    saveDraft();
  });
  el('showSignature').addEventListener('change', (e) => {
    state.quote.showSignature = e.target.checked;
    renderSheet();
    saveDraft();
  });
  el('quoteTerms').addEventListener('input', (e) => {
    state.quote.terms = e.target.value;
    renderSheet();
    saveDraft();
  });
  el('includeMeasuresOnSheet').addEventListener('change', (e) => {
    state.quote.includeMeasuresOnSheet = e.target.checked;
    renderSheet();
    saveDraft();
  });

  // Topbar actions
  el('btnNewQuote').addEventListener('click', () => {
    askConfirm(
      'Start New Blank Quotation?',
      'Any unsaved changes on the current draft will be replaced. Save first if you want to keep it.',
      'Start New',
      () => {
        state.quote = getBlankQuote(state.settings);
        switchView('builder');
        refreshAll();
        el('customerName').focus();
        showToast('New blank quotation ready');
      }
    );
  });

  el('btnSaveQuote').addEventListener('click', saveCurrentQuotation);
  el('btnPrintQuote').addEventListener('click', () => {
    switchView('builder');
    setTimeout(() => window.print(), 60);
  });
  el('btnPreviewPrint').addEventListener('click', () => window.print());
  el('btnWhatsApp').addEventListener('click', openWhatsApp);
  el('btnCopyText').addEventListener('click', copyShareText);
  el('btnDownloadPng').addEventListener('click', downloadQuotationPNG);

  // History actions
  el('historySearch').addEventListener('input', renderHistory);
  el('historyList').addEventListener('click', (e) => {
    const card = e.target.closest('.history-card');
    if (!card) return;
    const item = state.history.find((h) => h.id === card.dataset.hid);
    if (!item) return;

    if (e.target.closest('.h-open')) {
      state.quote = JSON.parse(JSON.stringify(item));
      if (item.companyId && state.settings.companies[item.companyId]) {
        state.settings.activeCompanyId = item.companyId;
        saveSettingsToStorage(state.settings);
      }
      switchView('builder');
      refreshAll();
      showToast(`Opened ${item.customerName}`);
    } else if (e.target.closest('.h-dup')) {
      const dup = JSON.parse(JSON.stringify(item));
      dup.id = null;
      dup.quoteNo = formatQuoteNumber(state.settings, dup.companyId || state.settings.activeCompanyId);
      dup.quoteDate = todayIso();
      dup.savedAt = null;
      state.quote = dup;
      if (dup.companyId && state.settings.companies[dup.companyId]) {
        state.settings.activeCompanyId = dup.companyId;
        saveSettingsToStorage(state.settings);
      }
      switchView('builder');
      refreshAll();
      showToast('Duplicated quotation as new draft');
    } else if (e.target.closest('.h-del')) {
      askConfirm('Delete Quotation?', `Delete quotation for "${item.customerName}" permanently?`, 'Delete', () => {
        state.history = state.history.filter((h) => h.id !== item.id);
        saveHistoryToStorage(state.history);
        renderHistory();
        renderHistoryBadge();
        showToast('Quotation deleted');
      });
    }
  });

  // Topbar company switcher (Diya Enterprise <-> Diya Interior)
  document.querySelectorAll('.company-pill[data-company]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const newId = btn.dataset.company;
      if (newId === state.settings.activeCompanyId) return;
      const oldComp = getActiveCompany(state.settings);
      const newComp = getCompany(state.settings, newId);
      state.settings.activeCompanyId = newId;
      state.quote.companyId = newId;

      // Smart quote number prefix swap if using the other company's prefix
      if (oldComp.quotePrefix && state.quote.quoteNo && state.quote.quoteNo.startsWith(oldComp.quotePrefix)) {
        state.quote.quoteNo = newComp.quotePrefix + state.quote.quoteNo.slice(oldComp.quotePrefix.length);
        el('quoteNo').value = state.quote.quoteNo;
      }

      saveSettingsToStorage(state.settings);
      renderBranding();
      renderSheet();
      saveDraft();
      if (state.activeView === 'settings') populateCompanyFieldsInSettings(newId);
      showToast(`Switched to ${newComp.businessLine1} ${newComp.businessLine2}`);
    });
  });

  // History company filter chips
  document.querySelectorAll('.filter-chip[data-hfilter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.historyFilter = chip.dataset.hfilter;
      document.querySelectorAll('.filter-chip[data-hfilter]').forEach((c) => c.classList.toggle('active', c === chip));
      renderHistory();
    });
  });

  // Settings company selector tabs
  document.querySelectorAll('.company-pill[data-edit-company]').forEach((btn) => {
    btn.addEventListener('click', () => {
      populateCompanyFieldsInSettings(btn.dataset.editCompany);
    });
  });

  // Backup export / import
  el('btnExportBackup').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      history: state.history,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Diya_Backup_${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Backup JSON exported!', 'success');
  });

  el('importBackupInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.settings) {
          localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(data.settings));
          state.settings = loadSettings();
        }
        if (Array.isArray(data.history)) {
          state.history = data.history;
          saveHistoryToStorage(state.history);
        }
        refreshAll();
        renderHistory();
        showToast('Backup imported successfully!', 'success');
      } catch {
        showToast('Invalid backup file', 'error');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  // Settings actions
  el('btnSaveSettings').addEventListener('click', saveSettingsFromForm);

  el('logoUploadInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1500000) {
      showToast('Logo image should be under 1.5 MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const comp = getCompany(state.settings, state.editingCompanyId || state.settings.activeCompanyId);
      comp.customLogoDataUrl = String(reader.result);
      saveSettingsToStorage(state.settings);
      renderBranding();
      showToast(`Custom logo updated for ${comp.businessLine1} ${comp.businessLine2}!`, 'success');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  el('btnResetLogo').addEventListener('click', () => {
    const comp = getCompany(state.settings, state.editingCompanyId || state.settings.activeCompanyId);
    comp.customLogoDataUrl = '';
    saveSettingsToStorage(state.settings);
    renderBranding();
    showToast(`Restored default ${comp.businessLine1} ${comp.businessLine2} logo`);
  });

  // Allow switching Flat / Per Unit mode label live in Settings table
  el('defaultRatesBody').addEventListener('change', (e) => {
    if (!e.target.classList.contains('def-link')) return;
    const tr = e.target.closest('tr');
    const isFlat = e.target.value === 'flat';
    tr.cells[3].textContent = isFlat ? 'Flat ₹' : 'Per Unit';
  });

  // Keyboard shortcut: Ctrl/Cmd + S saves quotation
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (state.activeView === 'settings') saveSettingsFromForm();
      else saveCurrentQuotation();
    }
  });

  // Init!
  refreshAll();
})();
