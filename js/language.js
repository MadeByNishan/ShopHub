// language.js - Comprehensive translation dictionary and engine for ShopHub (English and Nepali)
// Supports landing page, vendors/dashboard page, login page, and register page.

const TRANSLATIONS = {
  en: {
    // Navbar / Brand
    browse_shops: "Browse Shops",
    categories: "Categories",
    login: "Login",
    get_started: "Get Started",
    back_to_home: "← Back to Home",
    back_to_storefront: "← Back to Storefront",
    logout: "Sign Out",
    welcome: "Welcome",
    
    // Landing Hero
    live_badge: "🚀 Now live in your city",
    hero_title: "Shop From Nearby Stores",
    hero_sub: "Discover local shops, browse products, and order fast. No login required until checkout.",
    search_placeholder: "Search shops, products or categories…",
    search_btn: "Search",
    all: "All",
    groceries: "Groceries",
    general_store: "General",
    bakery: "Bakery",
    beverages: "Beverages",
    electronics: "Electronics",
    other: "Other",
    mixed: "Mixed",
    
    // Categories section
    shop_by_cat: "Shop by Category",
    shop_by_cat_sub: "Find exactly what you need from our wide range of stores",
    all_shops: "All Shops",
    
    // Shops section
    nearby_shops: "Nearby Partner Shops",
    nearby_shops_sub: "Directly ordering from local neighborhood sellers",
    km: "km",
    
    // Product View
    back_to_shops: "← Back to Shops",
    products_title: "Products",
    search_store_products: "Search products in this store…",
    no_products_found: "No products found",
    try_diff_product: "Try searching for a different product name",
    
    // Footer
    platform: "Platform",
    for_vendors: "For Vendors",
    pricing: "Pricing",
    company: "Company",
    about: "About",
    blog: "Blog",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    rights: "© 2024 ShopHub. All rights reserved.",

    // Login page
    login_title: "Log In",
    login_subtitle: "Choose your account type to continue",
    customer: "Customer",
    vendor: "Vendor",
    log_in_as: "Logging in as a",
    email_address: "Email Address",
    password: "Password",
    forgot_password: "Forgot password?",
    remember_me: "Remember me",
    donot_have_account: "Don't have an account?",
    register_now: "Register now",
    welcome_back: "Welcome Back!",
    welcome_back_desc: "Log in to manage your orders, favourite shops, or your vendor dashboard.",

    // Register page
    create_account: "Create Account",
    register_subtitle: "Select who you are and fill in your details",
    register_as: "Registering as a",
    step1: "Account",
    step2: "Personal",
    step3: "Store",
    first_name: "First Name",
    last_name: "Last Name",
    email: "Email",
    phone: "Phone Number",
    confirm_password: "Confirm Password",
    next: "Next Step",
    prev: "Previous",
    register_btn: "Register",
    join_as_customer: "Join as a Customer",
    join_customer_desc: "Shop from hundreds of local vendors near you — fast, easy, and free.",
    join_as_vendor: "Join as a Shop Vendor",
    join_vendor_desc: "Bring your retail store online, manage inventory, ledger accounts, and expand sales.",
    already_have_account: "Already have an account?",
    placeholder_first_name: "First name",
    placeholder_last_name: "Last name",
    placeholder_email: "you@example.com",
    placeholder_phone: "+977 98XXXXXXXX",
    placeholder_password: "Min. 8 characters",
    placeholder_confirm: "Re-enter password",
    delivery_address: "Delivery Address",
    placeholder_address: "Street, City",
    city: "City",
    placeholder_city: "Kathmandu",
    zip_postal: "ZIP / Postal",
    placeholder_zip: "44600",
    gender_label: "Gender",
    optional_label: "(optional)",
    male: "Male",
    female: "Female",
    other: "Other",
    agree_terms: "I agree to the Terms of Service and Privacy Policy",
    back: "← Back",
    create_account_btn: "Create Account 🎉",
    shop_name_label: "Shop / Business Name",
    placeholder_shop_name: "e.g. Fresh Mart",
    business_category_label: "Business Category",
    select_category: "Select a category",
    shop_address_label: "Shop Address",
    placeholder_shop_address: "Full shop address",
    shop_desc_label: "Shop Description",
    placeholder_shop_desc: "Tell customers what you sell…",
    agree_vendor_terms: "I agree to the Vendor Terms and Privacy Policy",
    register_store_btn: "Register Store",
    customer_success_title: "Account Created! 🎉",
    customer_success_msg: "Welcome to ShopHub! You can now browse and order from local stores.",
    vendor_success_title: "Store Registered! 🏪",
    vendor_success_msg: "Your store is under review. We will notify you within 24 hours.",
    go_to_login: "Go to Login →",
    cust_perk_1: "Browse & order instantly",
    cust_perk_2: "Save favourite shops",
    cust_perk_3: "Track orders live",
    cust_perk_4: "Exclusive member deals",
    vendor_perk_1: "Grow your sales online",
    vendor_perk_2: "Real-time order dashboard",
    vendor_perk_3: "Easy inventory management",
    vendor_perk_4: "Fast & secure payouts",
    clothing: "Clothing",
    pharmacy: "Pharmacy",
    restaurant: "Restaurant / Food",

    // Vendor Dashboard page
    vendor_badge: "Vendor",
    store_open: "Store Open",
    store_closed: "Store Closed",
    overview: "Overview",
    add_product: "Add Product",
    inventory: "Inventory / Stock",
    manage_orders: "Manage Orders",
    credit_ledger: "Credit Ledger",
    income_expenses: "Income & Expenses",
    todays_sales: "Today's Sales",
    active_credits: "Active Credits",
    active_orders: "Active Orders",
    stock_alerts: "Stock Alerts",
    recent_transactions: "Recent Transactions",
    sales_analytics: "Sales Analytics",
    quick_actions: "Quick Actions",
    log_sale: "Log Cash Sale",
    add_debt: "Add Debt/Credit Entry",
    record_expense: "Record Business Expense"
  },
  ne: {
    // Navbar / Brand
    browse_shops: "पसलहरू खोज्नुहोस्",
    categories: "वरिकरणहरू",
    login: "लगइन",
    get_started: "सुरु गर्नुहोस्",
    back_to_home: "← गृहपृष्ठमा फर्कनुहोस्",
    back_to_storefront: "← पसलमा फर्कनुहोस्",
    logout: "बाहिर निस्कनुहोस्",
    welcome: "स्वागत छ",

    // Landing Hero
    live_badge: "🚀 अब तपाईंको शहरमा उपलब्ध छ",
    hero_title: "नजिकैका पसलहरूबाट किनमेल गर्नुहोस्",
    hero_sub: "स्थानीय पसलहरू पत्ता लगाउनुहोस्, उत्पादनहरू ब्राउज गर्नुहोस्, र छिटो अर्डर गर्नुहोस्। चेकआउट नभएसम्म लगइन आवश्यक छैन।",
    search_placeholder: "पसलहरू, उत्पादनहरू वा कोटिहरू खोज्नुहोस्…",
    search_btn: "खोज्नुहोस्",
    all: "सबै",
    groceries: "खाद्यान्न",
    general_store: "किराना पसल",
    bakery: "बेकरी",
    beverages: "पेय पदार्थ",
    electronics: "इलेक्ट्रोनिक्स",
    other: "अन्य",
    mixed: "मिश्रित",

    // Categories section
    shop_by_cat: "कोटि अनुसार पसल",
    shop_by_cat_sub: "हाम्रो पसलहरूको फराकिलो दायराबाट आफूलाई चाहिने कुराहरू ठ्याक्कै फेला पार्नुहोस्",
    all_shops: "सबै पसलहरू",

    // Shops section
    nearby_shops: "नजिकैका साझेदार पसलहरू",
    nearby_shops_sub: "स्थानीय टोल-छिमेकका बिक्रेताहरूबाट सीधा अर्डर गर्नुहोस्",
    km: "कि.मी.",

    // Product View
    back_to_shops: "← पसलहरूमा फर्कनुहोस्",
    products_title: "उत्पादनहरू",
    search_store_products: "यस पसलमा उत्पादनहरू खोज्नुहोस्…",
    no_products_found: "कुनै उत्पादन फेला परेन",
    try_diff_product: "अर्को उत्पादन नाम खोज्ने प्रयास गर्नुहोस्",

    // Footer
    platform: "प्लेटफर्म",
    for_vendors: "विक्रेताहरूको लागि",
    pricing: "मूल्य निर्धारण",
    company: "कम्पनी",
    about: "हाम्रो बारेमा",
    blog: "ब्लग",
    contact: "सम्पर्क",
    legal: "कानूनी",
    privacy: "गोपनीयता",
    terms: "शर्तहरू",
    rights: "© २०२४ ShopHub। सबै अधिकार सुरक्षित।",

    // Login page
    login_title: "लगइन",
    login_subtitle: "अगाडि बढ्नको लागि आफ्नो खाता प्रकार रोज्नुहोस्",
    customer: "ग्राहक",
    vendor: "विक्रेता",
    log_in_as: "लगइन गर्दै",
    email_address: "इमेल ठेगाना",
    password: "पासवर्ड",
    forgot_password: "पासवर्ड बिर्सनुभयो?",
    remember_me: "मलाई सम्झनुहोस्",
    donot_have_account: "खाता छैन?",
    register_now: "अहिले दर्ता गर्नुहोस्",
    welcome_back: "स्वागत छ!",
    welcome_back_desc: "आफ्नो अर्डर, मनपर्ने पसलहरू, वा विक्रेता ड्यासबोर्ड व्यवस्थापन गर्न लगइन गर्नुहोस्।",

    // Register page
    create_account: "खाता सिर्जना गर्नुहोस्",
    register_subtitle: "तपाईं को हुनुहुन्छ चयन गर्नुहोस् र विवरण भर्नुहोस्",
    register_as: "दर्ता गर्दै",
    step1: "खाता",
    step2: "व्यक्तिगत",
    step3: "पसल",
    first_name: "पहिलो नाम",
    last_name: "थर",
    email: "इमेल",
    phone: "फोन नम्बर",
    confirm_password: "पासवर्ड पुष्टि गर्नुहोस्",
    next: "अर्को चरण",
    prev: "अघिल्लो",
    register_btn: "दर्ता गर्नुहोस्",
    join_as_customer: "ग्राहकको रूपमा जोडिनुहोस्",
    join_customer_desc: "तपाईं नजिकका सयौं स्थानीय बिक्रेताहरूबाट किनमेल गर्नुहोस् — छिटो, सजिलो र निःशुल्क।",
    join_as_vendor: "विक्रेताको रूपमा जोडिनुहोस्",
    join_vendor_desc: "आफ्नो पसल अनलाइन ल्याउनुहोस्, सूचीपत्र र खाता बहीहरू व्यवस्थापन गर्नुहोस् र बिक्री बढाउनुहोस्।",
    already_have_account: "पहिले नै खाता छ?",
    placeholder_first_name: "पहिलो नाम",
    placeholder_last_name: "थर",
    placeholder_email: "you@example.com",
    placeholder_phone: "+९७७ ९८xxxxxxxx",
    placeholder_password: "कमतीमा ८ अक्षरहरू",
    placeholder_confirm: "पासवर्ड पुन: प्रविष्ट गर्नुहोस्",
    delivery_address: "डेलिभरी ठेगाना",
    placeholder_address: "टोल, शहर",
    city: "शहर",
    placeholder_city: "काठमाडौं",
    zip_postal: "जिप / हुलाक कोड",
    placeholder_zip: "४४६००",
    gender_label: "लिङ्ग",
    optional_label: "(वैकल्पिक)",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    agree_terms: "म सेवाका सर्तहरू र गोपनीयता नीतिमा सहमत छु",
    back: "← पछाडि",
    create_account_btn: "खाता सिर्जना गर्नुहोस् 🎉",
    shop_name_label: "पसल / व्यवसायको नाम",
    placeholder_shop_name: "उदा: ताजा पसल",
    business_category_label: "व्यवसाय कोटी",
    select_category: "कोटी चयन गर्नुहोस्",
    shop_address_label: "पसलको ठेगाना",
    placeholder_shop_address: "पसलको पूरा ठेगाना",
    shop_desc_label: "पसलको विवरण",
    placeholder_shop_desc: "ग्राहकहरूलाई भन्नुहोस् तपाईं के बिक्री गर्नुहुन्छ…",
    agree_vendor_terms: "म विक्रेता सर्तहरू र गोपनीयता नीतिमा सहमत छु",
    register_store_btn: "दर्ता गर्नुहोस्",
    customer_success_title: "खाता सिर्जना भयो! 🎉",
    customer_success_msg: "ShopHub मा स्वागत छ! अब तपाईं स्थानीय पसलहरूबाट किनमेल गर्न सक्नुहुन्छ।",
    vendor_success_title: "पसल दर्ता भयो! 🏪",
    vendor_success_msg: "तपाईंको पसल समीक्षा अन्तर्गत छ। हामी २४ घण्टा भित्र सूचित गर्नेछौं।",
    go_to_login: "लगइनमा जानुहोस् →",
    cust_perk_1: "तत्काल ब्राउज र अर्डर गर्नुहोस्",
    cust_perk_2: "मनपर्ने पसलहरू बचत गर्नुहोस्",
    cust_perk_3: "अर्डरहरू प्रत्यक्ष ट्र्याक गर्नुहोस्",
    cust_perk_4: "विशेष सदस्य सुविधाहरू",
    vendor_perk_1: "आफ्नो अनलाइन बिक्री बढाउनुहोस्",
    vendor_perk_2: "वास्तविक समय अर्डर ड्यासबोर्ड",
    vendor_perk_3: "सजिलो सूची व्यवस्थापन",
    vendor_perk_4: "छिटो र सुरक्षित भुक्तानी",
    clothing: "कपडा पसल",
    pharmacy: "औषधि पसल",
    restaurant: "रेस्टुरेन्ट / खाना",

    // Vendor Dashboard page
    vendor_badge: "विक्रेता",
    store_open: "पसल खुल्ला छ",
    store_closed: "पसल बन्द छ",
    overview: "अवलोकन",
    add_product: "नयाँ उत्पादन",
    inventory: "सामान सूची / मौज्दात",
    manage_orders: "अर्डर व्यवस्थापन",
    credit_ledger: "उधारो खाता",
    income_expenses: "आय र व्यय",
    todays_sales: "आजको बिक्री",
    active_credits: "सक्रिय उधारो",
    active_orders: "सक्रिय अर्डर",
    stock_alerts: "मौज्दात चेतावनी",
    recent_transactions: "हालैका कारोबारहरू",
    sales_analytics: "बिक्री विश्लेषण",
    quick_actions: "द्रुत कार्यहरू",
    log_sale: "नगद बिक्री दर्ता",
    add_debt: "नयाँ उधारो प्रविष्टि",
    record_expense: "खर्च दर्ता गर्नुहोस्"
  }
};

let currentLang = localStorage.getItem('shLanguage') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('shLanguage', lang);
  updatePageTranslations();
  
  // Set toggle buttons visual state
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  
  // Notify other components
  window.dispatchEvent(new Event('languageChanged'));
}

function updatePageTranslations() {
  const t = TRANSLATIONS[currentLang];
  if (!t) return;

  // Search for any element containing [data-i18n]
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.setAttribute('placeholder', t[key]);
      } else {
        el.textContent = t[key];
      }
    }
  });
}

// Inject Language Dropdown / Switches dynamically to pages
function injectLanguageSelector() {
  // If there's already a container or we append to body/header
  let headerInner = document.querySelector('.header-inner') || document.querySelector('.auth-header') || document.querySelector('.top-navbar') || document.querySelector('.sidebar-header');
  if (!headerInner) return;

  // Create language switcher wrapper
  const wrap = document.createElement('div');
  wrap.className = 'lang-switcher';
  wrap.style.cssText = `
    display: flex;
    gap: 6px;
    align-items: center;
    background: rgba(0,0,0,0.05);
    padding: 4px;
    border-radius: 20px;
    margin-left: 12px;
  `;

  if (document.querySelector('.sidebar-header')) {
    wrap.style.background = 'rgba(255,255,255,0.08)';
  }

  wrap.innerHTML = `
    <button class="lang-toggle-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en" style="border:none; background:${currentLang === 'en' ? '#fff' : 'transparent'}; color:${currentLang === 'en' ? '#000' : 'inherit'}; font-weight:600; font-size:11px; padding:4px 10px; border-radius:14px; cursor:pointer;">EN</button>
    <button class="lang-toggle-btn ${currentLang === 'ne' ? 'active' : ''}" data-lang="ne" style="border:none; background:${currentLang === 'ne' ? '#fff' : 'transparent'}; color:${currentLang === 'ne' ? '#000' : 'inherit'}; font-weight:600; font-size:11px; padding:4px 10px; border-radius:14px; cursor:pointer;">ने</button>
  `;

  // Attach event handlers
  wrap.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const lang = this.getAttribute('data-lang');
      
      // Update local visually first
      wrap.querySelectorAll('.lang-toggle-btn').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'inherit';
      });
      this.style.background = '#fff';
      this.style.color = '#000';
      
      setLanguage(lang);
    });
  });

  headerInner.appendChild(wrap);
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
  injectLanguageSelector();
  updatePageTranslations();
});
