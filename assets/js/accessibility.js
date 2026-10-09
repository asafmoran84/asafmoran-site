/**
 * asafmoran.co.il — Accessible Toolbar Script (ת"י 5568 / WCAG 2.1 AA)
 * Fully modular, keyboard accessible, persistent, and multilingual (HE, EN, RU, AR, FR).
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'asaf_a11y_prefs';

  // 5-Language dictionary for the toolbar UI
  var I18N = {
    he: {
      toolbarTitle: 'סרגל נגישות',
      close: 'סגירת סרגל נגישות',
      langLabel: 'שפת סרגל:',
      textSize: 'גודל טקסט',
      zoomIn: 'הגדל A+',
      zoomOut: 'הקטן A-',
      zoomReset: 'איפוס A',
      contrastTitle: 'ניגודיות וצבעים',
      contrastHigh: 'ניגודיות גבוהה',
      contrastInvert: 'ניגודיות הפוכה',
      contrastMono: 'גווני אפור',
      displayTitle: 'תצוגה וקריאות',
      readableFont: 'פונט קריא',
      highlightLinks: 'הדגשת קישורים',
      highlightFocus: 'הדגשת פוקוס',
      stopAnim: 'עצירת תנועה',
      cursorTitle: 'סמן עכבר',
      cursorBlack: 'סמן שחור גדול',
      cursorWhite: 'סמן לבן גדול',
      resetAll: 'איפוס כל הגדרות הנגישות',
      statement: 'הצהרת נגישות מלאה'
    },
    en: {
      toolbarTitle: 'Accessibility Menu',
      close: 'Close accessibility menu',
      langLabel: 'Menu language:',
      textSize: 'Text Size',
      zoomIn: 'Increase A+',
      zoomOut: 'Decrease A-',
      zoomReset: 'Reset A',
      contrastTitle: 'Contrast & Colors',
      contrastHigh: 'High Contrast',
      contrastInvert: 'Invert Colors',
      contrastMono: 'Monochrome',
      displayTitle: 'Display & Readability',
      readableFont: 'Readable Font',
      highlightLinks: 'Highlight Links',
      highlightFocus: 'Highlight Focus',
      stopAnim: 'Pause Animations',
      cursorTitle: 'Mouse Cursor',
      cursorBlack: 'Big Black Cursor',
      cursorWhite: 'Big White Cursor',
      resetAll: 'Reset All Settings',
      statement: 'Accessibility Statement'
    },
    ru: {
      toolbarTitle: 'Меню доступности',
      close: 'Закрыть меню',
      langLabel: 'Язык меню:',
      textSize: 'Размер текста',
      zoomIn: 'Увеличить A+',
      zoomOut: 'Уменьшить A-',
      zoomReset: 'Сброс A',
      contrastTitle: 'Контрастность и цвет',
      contrastHigh: 'Высокий контраст',
      contrastInvert: 'Инверсия цвета',
      contrastMono: 'Оттенки серого',
      displayTitle: 'Отображение и чтение',
      readableFont: 'Читаемый шрифт',
      highlightLinks: 'Подчеркнуть ссылки',
      highlightFocus: 'Выделить фокус',
      stopAnim: 'Остановить анимацию',
      cursorTitle: 'Курсор мыши',
      cursorBlack: 'Большой черный курсор',
      cursorWhite: 'Большой белый курсор',
      resetAll: 'Сбросить все настройки',
      statement: 'Декларация о доступности'
    },
    ar: {
      toolbarTitle: 'قائمة إمكانية الوصول',
      close: 'إغلاق القائمة',
      langLabel: 'لغة القائمة:',
      textSize: 'حجم النص',
      zoomIn: 'تكبير A+',
      zoomOut: 'تصغير A-',
      zoomReset: 'إعادة ضبط A',
      contrastTitle: 'التباين والألوان',
      contrastHigh: 'تباين عالٍ',
      contrastInvert: 'عكس الألوان',
      contrastMono: 'أبيض وأسود',
      displayTitle: 'العرض والقراءة',
      readableFont: 'خط مقروء',
      highlightLinks: 'تمييز الروابط',
      highlightFocus: 'تمييز التركيز',
      stopAnim: 'إيقاف الرسوم المتحركة',
      cursorTitle: 'مؤشر الفأرة',
      cursorBlack: 'مؤشر أسود كبير',
      cursorWhite: 'مؤشر أبيض كبير',
      resetAll: 'إعادة ضبط الكل',
      statement: 'بيان إمكانية الوصول'
    },
    fr: {
      toolbarTitle: 'Menu Accessibilité',
      close: 'Fermer le menu',
      langLabel: 'Langue du menu :',
      textSize: 'Taille du texte',
      zoomIn: 'Agrandir A+',
      zoomOut: 'Réduire A-',
      zoomReset: 'Réinitialiser A',
      contrastTitle: 'Contraste et Couleurs',
      contrastHigh: 'Contraste élevé',
      contrastInvert: 'Inverser les couleurs',
      contrastMono: 'Niveaux de gris',
      displayTitle: 'Affichage et Lisibilité',
      readableFont: 'Police lisible',
      highlightLinks: 'Surligner les liens',
      highlightFocus: 'Mettre en valeur le focus',
      stopAnim: 'Arrêter les animations',
      cursorTitle: 'Curseur de souris',
      cursorBlack: 'Grand curseur noir',
      cursorWhite: 'Grand curseur blanc',
      resetAll: 'Réinitialiser tout',
      statement: "Déclaration d'accessibilité"
    }
  };

  // State object
  var state = {
    lang: 'he',
    fontSize: 'normal', // 'sm', 'normal', 'lg', 'xl'
    contrast: 'none',   // 'none', 'high', 'invert', 'mono'
    readableFont: false,
    highlightLinks: false,
    highlightFocus: false,
    stopAnim: false,
    cursor: 'none'      // 'none', 'black', 'white'
  };

  function loadPrefs() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        for (var k in parsed) {
          if (parsed.hasOwnProperty(k)) {
            state[k] = parsed[k];
          }
        }
      }
    } catch (e) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function applyState() {
    var doc = document.documentElement;

    // Font size classes
    doc.classList.remove('a11y-font-sm', 'a11y-font-lg', 'a11y-font-xl');
    if (state.fontSize === 'sm') doc.classList.add('a11y-font-sm');
    if (state.fontSize === 'lg') doc.classList.add('a11y-font-lg');
    if (state.fontSize === 'xl') doc.classList.add('a11y-font-xl');

    // Contrast classes
    doc.classList.remove('a11y-contrast-high', 'a11y-contrast-invert', 'a11y-contrast-mono');
    if (state.contrast === 'high') doc.classList.add('a11y-contrast-high');
    if (state.contrast === 'invert') doc.classList.add('a11y-contrast-invert');
    if (state.contrast === 'mono') doc.classList.add('a11y-contrast-mono');

    // Boolean toggles
    doc.classList.toggle('a11y-readable-font', !!state.readableFont);
    doc.classList.toggle('a11y-highlight-links', !!state.highlightLinks);
    doc.classList.toggle('a11y-highlight-focus', !!state.highlightFocus);
    doc.classList.toggle('a11y-stop-anim', !!state.stopAnim);

    // Cursor
    doc.classList.remove('a11y-cursor-black', 'a11y-cursor-white');
    if (state.cursor === 'black') doc.classList.add('a11y-cursor-black');
    if (state.cursor === 'white') doc.classList.add('a11y-cursor-white');

    updateUI();
  }

  function updateUI() {
    var modal = document.getElementById('a11y-modal');
    if (!modal) return;

    // Update active class on buttons
    function setBtnActive(id, isActive) {
      var el = document.getElementById(id);
      if (el) {
        el.classList.toggle('is-active', !!isActive);
        el.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
    }

    setBtnActive('a11y-btn-zoom-in', state.fontSize === 'lg' || state.fontSize === 'xl');
    setBtnActive('a11y-btn-zoom-out', state.fontSize === 'sm');
    setBtnActive('a11y-btn-zoom-reset', state.fontSize === 'normal');

    setBtnActive('a11y-btn-contrast-high', state.contrast === 'high');
    setBtnActive('a11y-btn-contrast-invert', state.contrast === 'invert');
    setBtnActive('a11y-btn-contrast-mono', state.contrast === 'mono');

    setBtnActive('a11y-btn-readable-font', state.readableFont);
    setBtnActive('a11y-btn-highlight-links', state.highlightLinks);
    setBtnActive('a11y-btn-highlight-focus', state.highlightFocus);
    setBtnActive('a11y-btn-stop-anim', state.stopAnim);

    setBtnActive('a11y-btn-cursor-black', state.cursor === 'black');
    setBtnActive('a11y-btn-cursor-white', state.cursor === 'white');

    // Update strings based on current toolbar language
    var t = I18N[state.lang] || I18N.he;
    var langSelect = document.getElementById('a11y-lang-select');
    if (langSelect) langSelect.value = state.lang;

    setText('a11y-text-title', t.toolbarTitle);
    setText('a11y-text-lang-label', t.langLabel);
    setText('a11y-text-text-size', t.textSize);
    setText('a11y-text-contrast', t.contrastTitle);
    setText('a11y-text-display', t.displayTitle);
    setText('a11y-text-cursor', t.cursorTitle);

    setText('a11y-lbl-zoom-in', t.zoomIn);
    setText('a11y-lbl-zoom-out', t.zoomOut);
    setText('a11y-lbl-zoom-reset', t.zoomReset);

    setText('a11y-lbl-contrast-high', t.contrastHigh);
    setText('a11y-lbl-contrast-invert', t.contrastInvert);
    setText('a11y-lbl-contrast-mono', t.contrastMono);

    setText('a11y-lbl-readable-font', t.readableFont);
    setText('a11y-lbl-highlight-links', t.highlightLinks);
    setText('a11y-lbl-highlight-focus', t.highlightFocus);
    setText('a11y-lbl-stop-anim', t.stopAnim);

    setText('a11y-lbl-cursor-black', t.cursorBlack);
    setText('a11y-lbl-cursor-white', t.cursorWhite);

    setText('a11y-lbl-reset-all', t.resetAll);
    setText('a11y-lbl-statement', t.statement);

    var closeBtn = document.getElementById('a11y-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', t.close);

    var trigger = document.getElementById('a11y-trigger');
    if (trigger) trigger.setAttribute('aria-label', t.toolbarTitle);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function injectDOM() {
    if (document.getElementById('a11y-trigger')) return;

    // Trigger Button
    var btn = document.createElement('button');
    btn.id = 'a11y-trigger';
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'a11y-modal');
    btn.setAttribute('aria-label', 'סרגל נגישות');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M15 7H9a1 1 0 0 0-1 1v5a1 1 0 0 0 2 0v-4h1v10a1 1 0 0 0 2 0V10h1v4a1 1 0 0 0 2 0V8a1 1 0 0 0-1-1z"/></svg>';
    document.body.appendChild(btn);

    // Backdrop
    var backdrop = document.createElement('div');
    backdrop.id = 'a11y-backdrop';
    document.body.appendChild(backdrop);

    // Modal
    var modal = document.createElement('div');
    modal.id = 'a11y-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'a11y-text-title');
    modal.innerHTML = [
      '<div class="a11y-header">',
      '  <div class="a11y-title-wrap">',
      '    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M15 7H9a1 1 0 0 0-1 1v5a1 1 0 0 0 2 0v-4h1v10a1 1 0 0 0 2 0V10h1v4a1 1 0 0 0 2 0V8a1 1 0 0 0-1-1z"/></svg>',
      '    <h2 class="a11y-title" id="a11y-text-title">סרגל נגישות</h2>',
      '  </div>',
      '  <button type="button" class="a11y-close-btn" id="a11y-close" aria-label="סגירה">',
      '    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
      '  </button>',
      '</div>',

      '<div class="a11y-lang-bar">',
      '  <span class="a11y-lang-label" id="a11y-text-lang-label">שפת סרגל:</span>',
      '  <select class="a11y-lang-select" id="a11y-lang-select">',
      '    <option value="he">עברית</option>',
      '    <option value="en">English</option>',
      '    <option value="ru">Русский</option>',
      '    <option value="ar">العربية</option>',
      '    <option value="fr">Français</option>',
      '  </select>',
      '</div>',

      '<div class="a11y-body">',
      '  <div>',
      '    <div class="a11y-section-title" id="a11y-text-text-size">גודל טקסט</div>',
      '    <div class="a11y-zoom-row">',
      '      <button type="button" class="a11y-zoom-btn" id="a11y-btn-zoom-in"><span id="a11y-lbl-zoom-in">הגדל A+</span></button>',
      '      <button type="button" class="a11y-zoom-btn" id="a11y-btn-zoom-reset"><span id="a11y-lbl-zoom-reset">איפוס A</span></button>',
      '      <button type="button" class="a11y-zoom-btn" id="a11y-btn-zoom-out"><span id="a11y-lbl-zoom-out">הקטן A-</span></button>',
      '    </div>',
      '  </div>',

      '  <div>',
      '    <div class="a11y-section-title" id="a11y-text-contrast">ניגודיות וצבעים</div>',
      '    <div class="a11y-grid">',
      '      <button type="button" class="a11y-btn" id="a11y-btn-contrast-high">',
      '        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2a10 10 0 0 1 0 20z"/></svg>',
      '        <span id="a11y-lbl-contrast-high">ניגודיות גבוהה</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-contrast-invert">',
      '        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v18"/></svg>',
      '        <span id="a11y-lbl-contrast-invert">ניגודיות הפוכה</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-contrast-mono" style="grid-column: span 2">',
      '        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="16" stroke="currentColor" stroke-width="2"/></svg>',
      '        <span id="a11y-lbl-contrast-mono">גווני אפור</span>',
      '      </button>',
      '    </div>',
      '  </div>',

      '  <div>',
      '    <div class="a11y-section-title" id="a11y-text-display">תצוגה וקריאות</div>',
      '    <div class="a11y-grid">',
      '      <button type="button" class="a11y-btn" id="a11y-btn-readable-font">',
      '        <svg viewBox="0 0 24 24"><path d="M4 20h3l1.5-4h7L17 20h3L13.5 4h-3L4 20zm5.2-6.5L12 6.8l2.8 6.7h-5.6z"/></svg>',
      '        <span id="a11y-lbl-readable-font">פונט קריא</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-highlight-links">',
      '        <svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
      '        <span id="a11y-lbl-highlight-links">הדגשת קישורים</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-highlight-focus">',
      '        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
      '        <span id="a11y-lbl-highlight-focus">הדגשת פוקוס</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-stop-anim">',
      '        <svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
      '        <span id="a11y-lbl-stop-anim">עצירת תנועה</span>',
      '      </button>',
      '    </div>',
      '  </div>',

      '  <div>',
      '    <div class="a11y-section-title" id="a11y-text-cursor">סמן עכבר</div>',
      '    <div class="a11y-grid">',
      '      <button type="button" class="a11y-btn" id="a11y-btn-cursor-black">',
      '        <svg viewBox="0 0 24 24"><path d="M4 4l7 17 3-7 7-3L4 4z"/></svg>',
      '        <span id="a11y-lbl-cursor-black">סמן שחור גדול</span>',
      '      </button>',
      '      <button type="button" class="a11y-btn" id="a11y-btn-cursor-white">',
      '        <svg viewBox="0 0 24 24"><path d="M4 4l7 17 3-7 7-3L4 4z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
      '        <span id="a11y-lbl-cursor-white">סמן לבן גדול</span>',
      '      </button>',
      '    </div>',
      '  </div>',
      '</div>',

      '<div class="a11y-footer">',
      '  <button type="button" class="a11y-reset-all-btn" id="a11y-btn-reset-all">',
      '    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
      '    <span id="a11y-lbl-reset-all">איפוס כל הגדרות הנגישות</span>',
      '  </button>',
      '  <a class="a11y-statement-link" id="a11y-lbl-statement" href="accessibility.html">הצהרת נגישות מלאה</a>',
      '</div>'
    ].join('\n');

    document.body.appendChild(modal);

    bindEvents();
  }

  function openModal() {
    var modal = document.getElementById('a11y-modal');
    var backdrop = document.getElementById('a11y-backdrop');
    var trigger = document.getElementById('a11y-trigger');
    if (!modal) return;

    modal.classList.add('is-active');
    if (backdrop) backdrop.classList.add('is-active');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');

    var closeBtn = document.getElementById('a11y-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = document.getElementById('a11y-modal');
    var backdrop = document.getElementById('a11y-backdrop');
    var trigger = document.getElementById('a11y-trigger');
    if (!modal) return;

    modal.classList.remove('is-active');
    if (backdrop) backdrop.classList.remove('is-active');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  }

  function toggleModal() {
    var modal = document.getElementById('a11y-modal');
    if (modal && modal.classList.contains('is-active')) {
      closeModal();
    } else {
      openModal();
    }
  }

  function bindEvents() {
    var trigger = document.getElementById('a11y-trigger');
    var closeBtn = document.getElementById('a11y-close');
    var backdrop = document.getElementById('a11y-backdrop');

    if (trigger) trigger.addEventListener('click', toggleModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    // Escape key closes
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        var modal = document.getElementById('a11y-modal');
        if (modal && modal.classList.contains('is-active')) {
          closeModal();
        }
      }
    });

    // Language select in toolbar
    var langSelect = document.getElementById('a11y-lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', function (e) {
        state.lang = e.target.value;
        savePrefs();
        updateUI();
        if (typeof window.setSiteLanguage === 'function') {
          window.setSiteLanguage(state.lang);
        }
      });
    }

    // Zoom Buttons
    addClick('a11y-btn-zoom-in', function () {
      if (state.fontSize === 'normal') state.fontSize = 'lg';
      else if (state.fontSize === 'lg') state.fontSize = 'xl';
      else if (state.fontSize === 'sm') state.fontSize = 'normal';
      applyAndSave();
    });

    addClick('a11y-btn-zoom-out', function () {
      if (state.fontSize === 'normal') state.fontSize = 'sm';
      else if (state.fontSize === 'xl') state.fontSize = 'lg';
      else if (state.fontSize === 'lg') state.fontSize = 'normal';
      applyAndSave();
    });

    addClick('a11y-btn-zoom-reset', function () {
      state.fontSize = 'normal';
      applyAndSave();
    });

    // Contrast Buttons
    addClick('a11y-btn-contrast-high', function () {
      state.contrast = state.contrast === 'high' ? 'none' : 'high';
      applyAndSave();
    });

    addClick('a11y-btn-contrast-invert', function () {
      state.contrast = state.contrast === 'invert' ? 'none' : 'invert';
      applyAndSave();
    });

    addClick('a11y-btn-contrast-mono', function () {
      state.contrast = state.contrast === 'mono' ? 'none' : 'mono';
      applyAndSave();
    });

    // Display & Reading
    addClick('a11y-btn-readable-font', function () {
      state.readableFont = !state.readableFont;
      applyAndSave();
    });

    addClick('a11y-btn-highlight-links', function () {
      state.highlightLinks = !state.highlightLinks;
      applyAndSave();
    });

    addClick('a11y-btn-highlight-focus', function () {
      state.highlightFocus = !state.highlightFocus;
      applyAndSave();
    });

    addClick('a11y-btn-stop-anim', function () {
      state.stopAnim = !state.stopAnim;
      applyAndSave();
    });

    // Cursor
    addClick('a11y-btn-cursor-black', function () {
      state.cursor = state.cursor === 'black' ? 'none' : 'black';
      applyAndSave();
    });

    addClick('a11y-btn-cursor-white', function () {
      state.cursor = state.cursor === 'white' ? 'none' : 'white';
      applyAndSave();
    });

    // Reset All
    addClick('a11y-btn-reset-all', function () {
      state.fontSize = 'normal';
      state.contrast = 'none';
      state.readableFont = false;
      state.highlightLinks = false;
      state.highlightFocus = false;
      state.stopAnim = false;
      state.cursor = 'none';
      applyAndSave();
    });
  }

  function addClick(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  }

  function applyAndSave() {
    savePrefs();
    applyState();
  }

  // Global API to sync language
  window.setA11yToolbarLanguage = function (newLang) {
    if (I18N[newLang] && state.lang !== newLang) {
      state.lang = newLang;
      savePrefs();
      updateUI();
    }
  };

  // Self-boot
  loadPrefs();
  // Apply classes right away
  applyState();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectDOM();
      applyState();
    });
  } else {
    injectDOM();
    applyState();
  }
})();
