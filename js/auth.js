/* =============================================
   ShopHub — Auth JS (Login + Register)
   ============================================= */

'use strict';

// ── Helpers ──────────────────────────────────
const $ = (id) => document.getElementById(id);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isPhone = (v) => /^\+?[\d\s\-]{7,15}$/.test(v.trim());

let toastTimer;
function showToast(msg, duration = 2800) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), duration);
}

function setError(id, msg) {
  const el = $(id);
  if (el) el.textContent = msg;
}

function clearError(id) {
  const el = $(id);
  if (el) el.textContent = '';
}

function setInputError(input, hasError) {
  const wrap = input?.closest('.input-wrap');
  if (!wrap) return;
  wrap.classList.toggle('error', hasError);
}

// ── Toggle password visibility ────────────────
function initTogglePw(btnId, inputId) {
  const btn = $(btnId);
  const inp = $(inputId);
  if (!btn || !inp) return;
  btn.addEventListener('click', () => {
    const isText = inp.type === 'text';
    inp.type = isText ? 'password' : 'text';
    btn.textContent = isText ? '👁' : '🙈';
    btn.setAttribute('aria-label', isText ? 'Show password' : 'Hide password');
  });
}

// ── Role selector (shared) ────────────────────
function initRoleSelector(onRoleChange) {
  const custBtn = $('roleCustomer');
  const vendorBtn = $('roleVendor');
  const hintEl = $('roleHint');
  if (!custBtn || !vendorBtn) return;

  let currentRole = 'customer';

  function setRole(role) {
    currentRole = role;
    custBtn.classList.toggle('active', role === 'customer');
    vendorBtn.classList.toggle('active', role === 'vendor');
    custBtn.setAttribute('aria-pressed', role === 'customer');
    vendorBtn.setAttribute('aria-pressed', role === 'vendor');
    if (hintEl) {
      const isLogin = document.title.startsWith('Login');
      const isEnglish = (localStorage.getItem('shLanguage') || 'en') === 'en';
      
      const actionText = isLogin 
        ? (isEnglish ? 'Logging in as a' : 'लगइन गर्दै:') 
        : (isEnglish ? 'Registering as a' : 'दर्ता गर्दै:');
        
      const roleText = role === 'customer'
        ? (isEnglish ? 'Customer' : 'ग्राहक')
        : (isEnglish ? 'Vendor' : 'विक्रेता');

      hintEl.innerHTML = `${actionText} <strong>${roleText}</strong>`;
    }
    if (typeof onRoleChange === 'function') onRoleChange(role);
  }

  custBtn.addEventListener('click', () => setRole('customer'));
  vendorBtn.addEventListener('click', () => setRole('vendor'));

  window.addEventListener('languageChanged', () => {
    setRole(currentRole);
  });

  return () => currentRole;
}


/* ============================================================
   LOGIN PAGE
   ============================================================ */
function initLoginPage() {
  const form = $('loginForm');
  if (!form) return;

  let getRole = initRoleSelector(() => { });

  initTogglePw('togglePw', 'loginPassword');

  // Forgot password
  $('forgotLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('📧 Password reset link sent! Check your inbox.');
  });

  // Social buttons
  $('googleLogin')?.addEventListener('click', () => {
    showToast('🔗 Redirecting to Google Sign-In…');
  });

  $('facebookLogin')?.addEventListener('click', () => {
    showToast('🔗 Redirecting to Facebook Sign-In…');
  });

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const email = $('loginEmail');
    const password = $('loginPassword');

    // Validate email
    if (!email.value.trim()) {
      setError('emailError', 'Email is required.');
      setInputError(email, true);
      valid = false;
    } else if (!isEmail(email.value)) {
      setError('emailError', 'Please enter a valid email address.');
      setInputError(email, true);
      valid = false;
    } else {
      clearError('emailError');
      setInputError(email, false);
    }

    // Validate password
    if (!password.value) {
      setError('passwordError', 'Password is required.');
      setInputError(password, true);
      valid = false;
    } else if (password.value.length < 6) {
      setError('passwordError', 'Password must be at least 6 characters.');
      setInputError(password, true);
      valid = false;
    } else {
      clearError('passwordError');
      setInputError(password, false);
    }

    if (!valid) return;

    // Simulate login
    const btn = $('loginBtn');
    const btnText = btn.querySelector('.btn-text');
    const btnLoader = btn.querySelector('.btn-loader');
    btn.disabled = true;
    if (btnText) btnText.hidden = true;
    if (btnLoader) btnLoader.hidden = false;
    btn.textContent = '⏳ Signing in…';

    setTimeout(() => {
      const role = getRole ? getRole() : 'customer';
      showToast(`✅ Welcome back! Signed in as ${role}.`);
      btn.disabled = false;
      btn.textContent = '✓ Success!';
      btn.style.background = '#16a34a';
      
      // Save current user email to localStorage for dashboard personalization
      if (role === 'customer') {
        const userEmail = email?.value || 'customer@shophub.com';
        localStorage.setItem('currentUser', JSON.stringify({
          name: userEmail.split('@')[0],
          email: userEmail
        }));
      }

      // Redirect after short delay
      setTimeout(() => {
        if (role === 'vendor') {
          window.location.href = 'vendor_dashboard.html';
        } else {
          window.location.href = 'customer_dashboard.html';
        }
      }, 1400);
    }, 1600);
  });

  // Live validation
  $('loginEmail')?.addEventListener('blur', () => {
    const el = $('loginEmail');
    if (el.value && !isEmail(el.value)) {
      setError('emailError', 'Please enter a valid email address.');
      setInputError(el, true);
    } else {
      clearError('emailError');
      setInputError(el, false);
    }
  });
}


/* ============================================================
   REGISTER PAGE
   ============================================================ */
function initRegisterPage() {
  const step1Form = $('step1Form');
  if (!step1Form) return;

  let currentRole = 'customer';

  function updatePanel(role) {
    const lang = localStorage.getItem('shLanguage') || 'en';
    const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
    
    const panelIcon = $('panelIcon');
    const panelTitle = $('panelTitle');
    const panelDesc = $('panelDesc');
    const panelPerks = $('panelPerks');
    const panelIllustration = $('panelIllustration');
    
    if (role === 'customer') {
      if (panelIcon) panelIcon.textContent = '🛍';
      if (panelTitle) panelTitle.textContent = t.join_as_customer;
      if (panelDesc) panelDesc.textContent = t.join_customer_desc;
      if (panelPerks) {
        panelPerks.innerHTML = [
          t.cust_perk_1,
          t.cust_perk_2,
          t.cust_perk_3,
          t.cust_perk_4
        ].map((p, i) => {
          const icons = ['🚀', '❤️', '📦', '🎁'];
          return `<li><span class="perk-icon">${icons[i]}</span>${p}</li>`;
        }).join('');
      }
      if (panelIllustration) panelIllustration.textContent = '🛍';
    } else {
      if (panelIcon) panelIcon.textContent = '🛍';
      if (panelTitle) panelTitle.textContent = t.join_as_vendor;
      if (panelDesc) panelDesc.textContent = t.join_vendor_desc;
      if (panelPerks) {
        panelPerks.innerHTML = [
          t.vendor_perk_1,
          t.vendor_perk_2,
          t.vendor_perk_3,
          t.vendor_perk_4
        ].map((p, i) => {
          const icons = ['📈', '📊', '🤝', '💳'];
          return `<li><span class="perk-icon">${icons[i]}</span>${p}</li>`;
        }).join('');
      }
      if (panelIllustration) panelIllustration.textContent = '🛍';
    }
  }

  // ── Steps ──
  function showStep(stepId) {
    document.querySelectorAll('.step-form').forEach(f => f.classList.remove('active'));
    const target = $(stepId);
    if (target) target.classList.add('active');
  }

  function setStepState(stepNum, totalSteps) {
    // Step dots
    ['step1Dot', 'step2Dot', 'step3Dot'].forEach((id, idx) => {
      const dot = $(id);
      if (!dot) return;
      dot.classList.remove('active', 'done');
      if (idx + 1 < stepNum) dot.classList.add('done');
      if (idx + 1 === stepNum) dot.classList.add('active');
    });
    // Lines
    ['vendorLine'].forEach(id => {
      const line = $(id);
      if (line) line.classList.toggle('done', stepNum > 2);
    });
  }

  // ── Role change ──
  function onRoleChange(role) {
    currentRole = role;
    updatePanel(role);

    // Show/hide step 3 for vendor
    const step3Dot = $('step3Dot');
    const vendorLine = $('vendorLine');
    const step2Label = $('step2Label');
    if (step3Dot) step3Dot.hidden = role === 'customer';
    if (vendorLine) vendorLine.hidden = role === 'customer';
    if (step2Label) {
      const lang = localStorage.getItem('shLanguage') || 'en';
      const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
      step2Label.textContent = t.step2;
    }
  }

  const getRole = initRoleSelector(onRoleChange);
  updatePanel('customer');

  window.addEventListener('languageChanged', () => {
    updatePanel(currentRole);
    const step2Label = $('step2Label');
    if (step2Label) {
      const lang = localStorage.getItem('shLanguage') || 'en';
      const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
      step2Label.textContent = t.step2;
    }
    if (!$('successState').hidden) {
      completeRegistration(currentRole);
    }
  });

  // ── Password strength ──
  $('regPassword')?.addEventListener('input', () => {
    const val = $('regPassword').value;
    const bar = $('pwBar');
    const label = $('pwLabel');
    if (!bar || !label) return;

    let strength = 0;
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    const configs = [
      { w: '0%', bg: 'transparent', text: '' },
      { w: '25%', bg: '#ef4444', text: '⚠️ Weak' },
      { w: '50%', bg: '#f97316', text: '🟡 Fair' },
      { w: '75%', bg: '#eab308', text: '🔵 Good' },
      { w: '100%', bg: '#22c55e', text: '✅ Strong' },
    ];
    const c = configs[strength] || configs[0];
    bar.style.width = val ? c.w : '0%';
    bar.style.background = c.bg;
    label.textContent = val ? c.text : '';
    label.style.color = c.bg;
  });

  initTogglePw('togglePw1', 'regPassword');
  initTogglePw('togglePw2', 'regConfirm');

  // ── STEP 1 VALIDATION & SUBMIT ──
  step1Form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const first = $('regFirstName');
    const last = $('regLastName');
    const email = $('regEmail');
    const phone = $('regPhone');
    const password = $('regPassword');
    const confirm = $('regConfirm');

    // First name
    if (!first.value.trim()) {
      setError('firstNameError', 'First name is required.'); setInputError(first, true); valid = false;
    } else { clearError('firstNameError'); setInputError(first, false); }

    // Last name
    if (!last.value.trim()) {
      setError('lastNameError', 'Last name is required.'); setInputError(last, true); valid = false;
    } else { clearError('lastNameError'); setInputError(last, false); }

    // Email
    if (!email.value.trim()) {
      setError('regEmailError', 'Email is required.'); setInputError(email, true); valid = false;
    } else if (!isEmail(email.value)) {
      setError('regEmailError', 'Please enter a valid email.'); setInputError(email, true); valid = false;
    } else { clearError('regEmailError'); setInputError(email, false); }

    // Phone
    if (!phone.value.trim()) {
      setError('regPhoneError', 'Phone number is required.'); setInputError(phone, true); valid = false;
    } else if (!isPhone(phone.value)) {
      setError('regPhoneError', 'Please enter a valid phone number.'); setInputError(phone, true); valid = false;
    } else { clearError('regPhoneError'); setInputError(phone, false); }

    // Password
    if (!password.value) {
      setError('regPwError', 'Password is required.'); setInputError(password, true); valid = false;
    } else if (password.value.length < 8) {
      setError('regPwError', 'Password must be at least 8 characters.'); setInputError(password, true); valid = false;
    } else { clearError('regPwError'); setInputError(password, false); }

    // Confirm
    if (confirm.value !== password.value) {
      setError('regConfirmError', 'Passwords do not match.'); setInputError(confirm, true); valid = false;
    } else { clearError('regConfirmError'); setInputError(confirm, false); }

    if (!valid) return;

    // Advance to step 2
    if (currentRole === 'customer') {
      showStep('step2CustomerForm');
      setStepState(2, 2);
    } else {
      showStep('step2VendorForm');
      setStepState(2, 3);
    }
  });

  // ── Back buttons ──
  $('backStep2Customer')?.addEventListener('click', () => {
    showStep('step1Form');
    setStepState(1, 2);
  });

  $('backStep2Vendor')?.addEventListener('click', () => {
    showStep('step1Form');
    setStepState(1, 3);
  });

  // ── STEP 2 CUSTOMER ──
  $('step2CustomerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const addr = $('custAddress');
    const terms = $('custTerms');

    if (!addr.value.trim()) {
      setError('custAddressError', 'Delivery address is required.'); setInputError(addr, true); valid = false;
    } else { clearError('custAddressError'); setInputError(addr, false); }

    if (!terms.checked) {
      setError('custTermsError', 'You must accept the Terms of Service.'); valid = false;
    } else { clearError('custTermsError'); }

    if (!valid) return;
    completeRegistration('customer');
  });

  // ── STEP 2 VENDOR ──
  $('step2VendorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = $('shopName');
    const cat = $('shopCategory');
    const addr = $('shopAddress');
    const terms = $('vendorTerms');

    if (!name.value.trim()) {
      setError('shopNameError', 'Shop name is required.'); setInputError(name, true); valid = false;
    } else { clearError('shopNameError'); setInputError(name, false); }

    if (!cat.value) {
      setError('shopCatError', 'Please select a category.'); setInputError(cat, true); valid = false;
    } else { clearError('shopCatError'); setInputError(cat, false); }

    if (!addr.value.trim()) {
      setError('shopAddressError', 'Shop address is required.'); setInputError(addr, true); valid = false;
    } else { clearError('shopAddressError'); setInputError(addr, false); }

    if (!terms.checked) {
      setError('vendorTermsError', 'You must accept the Vendor Terms.'); valid = false;
    } else { clearError('vendorTermsError'); }

    if (!valid) return;
    completeRegistration('vendor');
  });

  // ── Show success ──
  function completeRegistration(role) {
    // Hide all step forms
    document.querySelectorAll('.step-form').forEach(f => f.classList.remove('active'));

    // Update step dots to all done
    ['step1Dot', 'step2Dot'].forEach(id => {
      const d = $(id); if (d) { d.classList.remove('active'); d.classList.add('done'); }
    });

    const successState = $('successState');
    const successTitle = $('successTitle');
    const successMsg = $('successMsg');

    const lang = localStorage.getItem('shLanguage') || 'en';
    const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

    if (successTitle) successTitle.textContent = role === 'vendor' ? t.vendor_success_title : t.customer_success_title;
    if (successMsg) successMsg.textContent = role === 'vendor' ? t.vendor_success_msg : t.customer_success_msg;

    if (successState) successState.hidden = false;

    showToast(role === 'vendor'
      ? (lang === 'en' ? '🏪 Vendor account submitted for review!' : '🏪 विक्रेता खाता समीक्षाको लागि पेश गरियो!')
      : (lang === 'en' ? '🎉 Customer account created successfully!' : '🎉 ग्राहक खाता सफलतापूर्वक सिर्जना भयो!')
    );
  }
}

/* =============================================
   INIT — detect which page we're on
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  if ($('loginForm')) initLoginPage();
  if ($('step1Form')) initRegisterPage();
});