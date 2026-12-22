/**
 * asafmoran.co.il - Guide Pre-Gate & Laser Coaching CTA Funnel
 * Pure ES5 for file:// and broad browser compatibility.
 */
(function () {
  'use strict';

  var STORAGE_UNLOCK_MAP_KEY = 'am_unlocked_guides';
  var STORAGE_GATE_LEAD_KEY = 'am_gate_lead';
  var STORAGE_LASER_LEAD_KEY = 'am_laser_lead';
  var TEST_KEYWORD = 'בדיקה';

  var ALLOWED_GUIDES = {
    'decision-guide.html': 'מפסיקים להתלבט',
    'brain-dump-guide.html': 'מדיטציה לראש',
    'brain-dump-en.html': 'Daily Brain Dump Guide',
    'brain-dump-ru.html': 'Ежедневная выгрузка мыслей (Brain Dump)',
    'brain-dump-ar.html': 'دليل تفريغ الأفكار اليومي (Brain Dump)',
    'brain-dump-fr.html': 'Guide de décharge mentale quotidienne (Brain Dump)',
    'eisenhower-matrix.html': 'לעשות סדר במשימות',
    'guide-illuminate-way.html': 'להאיר את הדרך: מפת הדרכים לפעולה ובהירות',
    'guide-unconditional-self-love.html': 'אהבה עצמית ללא תנאים: חוסן פנימי ושקט מנטלי',
    'guide-inner-power.html': 'הכוח שבפנים: הפיכת משבר למנוף של משמעות',
    'guide-releasing-anger.html': 'שחרור כעסים ובניית שקט פנימי: ריבונות רגשית',
    'guide-living-with-power.html': 'לחיות בעוצמה: ניהול אנרגיה, קצב וביצועים',
    'guide-conquering-procrastination.html': 'לנצח את הדחיינות: מעמדת הנמנע לעמדת הנוכח',
    'guide-smart-communication.html': 'מה שאומרים באמת: העברת מסרים חכמה ומשפיעה',
    'guide-custom-mentoring.html': 'מה למדתי מהמנטורים ששינו למיליונים את חייהם'
  };

  function trim(str) {
    return String(str || '').replace(/^\s+|\s+$/g, '');
  }

  function isTestKeyword(val) {
    return trim(val) === TEST_KEYWORD;
  }

  function hasTestBypass(fieldDefs) {
    for (var i = 0; i < fieldDefs.length; i++) {
      if (fieldDefs[i].input && isTestKeyword(fieldDefs[i].input.value)) {
        return true;
      }
    }
    return false;
  }

  function validateName(val) {
    var v = trim(val);
    if (!v) return 'נא להזין שם מלא.';
    if (!isTestKeyword(v) && v.length < 2) return 'נא להזין שם מלא (לפחות 2 תווים).';
    return '';
  }

  function validateEmail(val) {
    var v = trim(val);
    if (!v) return 'נא להזין כתובת מייל.';
    if (!isTestKeyword(v) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      return 'נא להזין כתובת מייל תקינה.';
    }
    return '';
  }

  function validatePhone(val) {
    var v = trim(val);
    if (!v) return 'נא להזין מספר טלפון.';
    if (!isTestKeyword(v)) {
      var digitsOnly = v.replace(/[\s\-\(\)\.]+/g, '');
      if (!/^\+?\d{9,15}$/.test(digitsOnly)) {
        return 'נא להזין מספר טלפון תקין (לפחות 9 ספרות).';
      }
    }
    return '';
  }

  function getQueryParam(name) {
    var search = window.location.search || '';
    if (!search) return '';
    var pairs = search.replace(/^\?/, '').split('&');
    for (var i = 0; i < pairs.length; i++) {
      var parts = pairs[i].split('=');
      if (decodeURIComponent(parts[0] || '') === name) {
        return decodeURIComponent((parts[1] || '').replace(/\+/g, ' '));
      }
    }
    return '';
  }

  function resolveSafeGuide(raw) {
    var clean = trim(raw).split('?')[0].split('#')[0];
    if (clean && clean.indexOf('.') === -1) {
      clean = clean + '.html';
    }
    if (Object.prototype.hasOwnProperty.call(ALLOWED_GUIDES, clean)) {
      return clean;
    }
    // Automatically allow any future local guide file named guide-*.html
    if (/^[a-z0-9][a-z0-9-]*\.html$/i.test(clean) && clean.indexOf('guide-') === 0 && clean !== 'guide-gate.html') {
      return clean;
    }
    return 'decision-guide.html';
  }

  function getUnlockKey(guideFile) {
    return (guideFile.indexOf('brain-dump-') === 0) ? 'brain-dump' : guideFile;
  }

  function isGuideUnlocked(guideFile) {
    try {
      var raw = sessionStorage.getItem(STORAGE_UNLOCK_MAP_KEY);
      if (!raw) return false;
      var map = JSON.parse(raw);
      return Boolean(map && map[getUnlockKey(guideFile)]);
    } catch (e) {
      return false;
    }
  }

  function setGuideUnlocked(guideFile, leadData) {
    try {
      var raw = sessionStorage.getItem(STORAGE_UNLOCK_MAP_KEY);
      var map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== 'object') map = {};
      map[getUnlockKey(guideFile)] = true;
      sessionStorage.setItem(STORAGE_UNLOCK_MAP_KEY, JSON.stringify(map));
      if (leadData && !leadData.isTestBypass) {
        sessionStorage.setItem(STORAGE_GATE_LEAD_KEY, JSON.stringify(leadData));
      } else {
        sessionStorage.removeItem(STORAGE_GATE_LEAD_KEY);
      }
    } catch (e) {}
  }

  function attachValidatedForm(form, onValidSubmit) {
    if (!form) return;

    var nameInput = form.querySelector('[data-field="name"]');
    var emailInput = form.querySelector('[data-field="email"]');
    var phoneInput = form.querySelector('[data-field="phone"]');
    var submitBtn = form.querySelector('[type="submit"]');
    var alertBox = form.querySelector('.funnel-form-alert');

    var fieldDefs = [
      { input: nameInput, validator: validateName, errorEl: form.querySelector('[data-error-for="name"]') },
      { input: emailInput, validator: validateEmail, errorEl: form.querySelector('[data-error-for="email"]') },
      { input: phoneInput, validator: validatePhone, errorEl: form.querySelector('[data-error-for="phone"]') }
    ];

    function setFieldError(def, msg) {
      if (!def.input) return;
      if (msg) {
        def.input.classList.add('is-invalid');
        def.input.setAttribute('aria-invalid', 'true');
        if (def.errorEl) {
          def.errorEl.textContent = msg;
          def.errorEl.classList.add('is-visible');
        }
      } else {
        def.input.classList.remove('is-invalid');
        def.input.setAttribute('aria-invalid', 'false');
        if (def.errorEl) {
          def.errorEl.textContent = '';
          def.errorEl.classList.remove('is-visible');
        }
      }
    }

    function allFieldsValid() {
      if (hasTestBypass(fieldDefs)) return true;
      for (var i = 0; i < fieldDefs.length; i++) {
        var def = fieldDefs[i];
        if (!def.input) return false;
        if (def.validator(def.input.value) !== '') return false;
      }
      return true;
    }

    function syncButtonState() {
      if (!submitBtn) return;
      var ready = allFieldsValid();
      if (ready) {
        submitBtn.classList.remove('is-locked');
        submitBtn.classList.add('is-ready');
        submitBtn.setAttribute('aria-disabled', 'false');
      } else {
        submitBtn.classList.remove('is-ready');
        submitBtn.classList.add('is-locked');
        submitBtn.setAttribute('aria-disabled', 'true');
      }
    }

    for (var i = 0; i < fieldDefs.length; i++) {
      (function (def) {
        if (!def.input) return;
        def.input.addEventListener('input', function () {
          if (hasTestBypass(fieldDefs)) {
            for (var k = 0; k < fieldDefs.length; k++) {
              setFieldError(fieldDefs[k], '');
            }
            if (alertBox) alertBox.classList.remove('is-visible');
          } else {
            if (def.input.classList.contains('is-invalid')) {
              setFieldError(def, def.validator(def.input.value));
            }
            if (alertBox && allFieldsValid()) {
              alertBox.classList.remove('is-visible');
            }
          }
          syncButtonState();
        });
        def.input.addEventListener('blur', function () {
          if (hasTestBypass(fieldDefs)) {
            for (var k = 0; k < fieldDefs.length; k++) {
              setFieldError(fieldDefs[k], '');
            }
          } else if (trim(def.input.value) !== '') {
            setFieldError(def, def.validator(def.input.value));
          }
          syncButtonState();
        });
      })(fieldDefs[i]);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bypass = hasTestBypass(fieldDefs);
      var firstInvalid = null;
      var hasErrors = false;

      if (bypass) {
        for (var k = 0; k < fieldDefs.length; k++) {
          setFieldError(fieldDefs[k], '');
        }
      } else {
        for (var j = 0; j < fieldDefs.length; j++) {
          var def = fieldDefs[j];
          if (!def.input) continue;
          var msg = def.validator(def.input.value);
          setFieldError(def, msg);
          if (msg) {
            hasErrors = true;
            if (!firstInvalid) firstInvalid = def.input;
          }
        }
      }

      syncButtonState();

      if (hasErrors) {
        if (alertBox) {
          alertBox.textContent = 'נא למלא את כל שדות החובה (שם מלא, מייל וטלפון) כדי להמשיך.';
          alertBox.classList.add('is-visible');
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (alertBox) alertBox.classList.remove('is-visible');

      onValidSubmit({
        isTestBypass: bypass,
        name: bypass ? '' : trim(nameInput.value),
        email: bypass ? '' : trim(emailInput.value),
        phone: bypass ? '' : trim(phoneInput.value),
        submittedAt: new Date().toISOString()
      });
    });

    syncButtonState();
  }

  function initGuideCardLinks() {
    var links = document.querySelectorAll('#guide .guide-card a.btn, .guides-grid .guide-card a.card-btn');
    if (!links || !links.length) return;

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href') || 'decision-guide.html';
        var guideFile = resolveSafeGuide(href);
        if (isGuideUnlocked(guideFile)) return;
        e.preventDefault();
        window.location.href = 'guide-gate.html?guide=' + encodeURIComponent(guideFile);
      });
    }
  }

  function initGatePage() {
    var gateForm = document.getElementById('guide-gate-form');
    if (!gateForm) return;

    var rawGuide = getQueryParam('guide');
    var targetGuide = resolveSafeGuide(rawGuide);

    var targetLabel = document.getElementById('gate-target-title');
    if (targetLabel) {
      targetLabel.textContent = ALLOWED_GUIDES[targetGuide] || 'מדריך מעשי מאת אסף מורן';
    }

    var guideSelect = document.getElementById('gate-guide-select');
    if (guideSelect) {
      guideSelect.value = targetGuide;
      guideSelect.addEventListener('change', function () {
        targetGuide = resolveSafeGuide(guideSelect.value);
        if (targetLabel) {
          targetLabel.textContent = ALLOWED_GUIDES[targetGuide] || 'מדריך מעשי מאת אסף מורן';
        }
      });
    }

    attachValidatedForm(gateForm, function (lead) {
      lead.guide = targetGuide;
      setGuideUnlocked(targetGuide, lead);
      window.location.href = targetGuide;
    });
  }

  function initLaserCtaForms() {
    var forms = document.querySelectorAll('[data-laser-cta-form]');
    if (!forms || !forms.length) return;

    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        var sourceGuide = form.getAttribute('data-source-guide') || '';
        attachValidatedForm(form, function (lead) {
          if (!lead.isTestBypass) {
            lead.sourceGuide = sourceGuide;
            try {
              sessionStorage.setItem(STORAGE_LASER_LEAD_KEY, JSON.stringify(lead));
            } catch (e) {}
          } else {
            try {
              sessionStorage.removeItem(STORAGE_LASER_LEAD_KEY);
            } catch (e) {}
          }
          window.location.href = 'laser-coaching-checkout.html?from=' + encodeURIComponent(sourceGuide);
        });
      })(forms[i]);
    }
  }

  function initCheckoutPage() {
    var summaryEl = document.getElementById('laser-checkout-summary');
    if (!summaryEl) return;

    var lead = null;
    try {
      var raw = sessionStorage.getItem(STORAGE_LASER_LEAD_KEY);
      if (raw) lead = JSON.parse(raw);
    } catch (e) {}

    var nameEl = document.getElementById('checkout-lead-name');
    var emailEl = document.getElementById('checkout-lead-email');
    var phoneEl = document.getElementById('checkout-lead-phone');
    var detailsWrap = document.getElementById('checkout-lead-details');

    if (lead && lead.name) {
      if (nameEl) nameEl.textContent = lead.name;
      if (emailEl) emailEl.textContent = lead.email || '';
      if (phoneEl) phoneEl.textContent = lead.phone || '';
      if (detailsWrap) detailsWrap.style.display = 'block';
    }
  }

  function init() {
    initGuideCardLinks();
    initGatePage();
    initLaserCtaForms();
    initCheckoutPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
