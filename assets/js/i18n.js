/**
 * asafmoran.co.il - Multilingual System (i18n) & Language Switcher
 * Supports: Hebrew (he), English (en), Russian (ru), Arabic (ar), French (fr).
 * Automatic RTL/LTR direction toggle, tab-session persistence, clean reload on switch,
 * and comprehensive coverage across site & digital guides.
 */

(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'asaf_site_lang';
  var ACTIVE_TABS_KEY = 'asaf_active_tabs';
  var TAB_ID_KEY = 'asaf_tab_id';
  var TAB_TIMEOUT = 3500;

  // Track unique tab ID & detect if this tab is freshly opened without prior session
  var tabId = null;
  var isFreshTabSession = false;

  try {
    tabId = sessionStorage.getItem(TAB_ID_KEY);
    if (!tabId) {
      tabId = 'tab_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
      sessionStorage.setItem(TAB_ID_KEY, tabId);
      isFreshTabSession = true;
    }
  } catch (e) {
    tabId = 'tab_fallback_' + Date.now();
  }

  // Active tabs tracking across browser
  function countOtherActiveTabs() {
    try {
      var now = Date.now();
      var raw = localStorage.getItem(ACTIVE_TABS_KEY);
      var tabs = raw ? JSON.parse(raw) : {};
      var count = 0;
      var activeTabs = {};

      for (var id in tabs) {
        if (Object.prototype.hasOwnProperty.call(tabs, id)) {
          if (id !== tabId && (now - tabs[id]) < TAB_TIMEOUT) {
            count++;
            activeTabs[id] = tabs[id];
          }
        }
      }
      activeTabs[tabId] = now;
      localStorage.setItem(ACTIVE_TABS_KEY, JSON.stringify(activeTabs));
      return count;
    } catch (e) {
      return 0;
    }
  }

  function beatHeart() {
    try {
      var now = Date.now();
      var raw = localStorage.getItem(ACTIVE_TABS_KEY);
      var tabs = raw ? JSON.parse(raw) : {};
      tabs[tabId] = now;
      for (var id in tabs) {
        if (now - tabs[id] > 5000) {
          delete tabs[id];
        }
      }
      localStorage.setItem(ACTIVE_TABS_KEY, JSON.stringify(tabs));
    } catch (e) {}
  }

  function leaveTab() {
    try {
      var raw = localStorage.getItem(ACTIVE_TABS_KEY);
      if (raw) {
        var tabs = JSON.parse(raw);
        delete tabs[tabId];
        localStorage.setItem(ACTIVE_TABS_KEY, JSON.stringify(tabs));
      }
    } catch (e) {}
  }

  window.addEventListener('beforeunload', leaveTab);
  window.addEventListener('pagehide', leaveTab);
  setInterval(beatHeart, 1500);

  // Session disclaimer texts in all 5 languages
  var DISCLAIMERS = {
    he: 'שים לב: המפגשים עצמם מתקיימים בעברית בלבד.',
    en: 'Please note: Coaching sessions and clinic meetings are conducted in Hebrew only.',
    ru: 'Обратите внимание: индивидуальные встречи и коучинг-сессии проводятся только на иврите.',
    ar: 'يرجى الملاحظة: تُعقد جلسات التدريب واللقاءات في العيادة باللغة العبرية فقط.',
    fr: 'Veuillez noter : Les séances de coaching et les rendez-vous ont lieu uniquement en hébreu.'
  };

  var LANG_NAMES = {
    he: 'עברית',
    en: 'English',
    ru: 'Русский',
    ar: 'العربية',
    fr: 'Français'
  };

  var LANG_FLAGS = {
    he: '🇮🇱',
    en: '🇬🇧',
    ru: '🇷🇺',
    ar: '🇸🇦',
    fr: '🇫🇷'
  };

  // Translations dictionary
  var DICTIONARY = {
    he: {
      'brand.name': 'אסף מורן',
      'brand.tagline': 'מתקיעות - לפעולה',
      'skip': 'דלג לתוכן המרכזי',
      'nav.home': 'עמוד הבית',
      'nav.about': 'עליי',
      'nav.how': 'איך זה עובד',
      'nav.guides': 'מדריכים',
      'nav.packages': 'חבילות',
      'nav.faq': 'שאלות נפוצות',
      'nav.contact': 'יצירת קשר',
      'nav.talk': 'בואו נדבר',
      'nav.fit_call': 'לשיחת התאמה',
      'nav.services': 'שירותי מנטורינג לביטחון עצמי חזק',
      'nav.videos': 'ספריית וידאו',
      'hero.trust_mentor': 'מנטור לביטחון עצמי חזק',

      'hero.badge': 'בתוכנית להכשרתי כמאמן אישי ומשתף מהמסע שלי',
      'hero.title': 'לצאת מהערפל. <span class="hl">להחליט.</span> ולפעול',
      'hero.sub': 'מפגשים אישיים להתמודדות עם המקומות שבהם אתם תקועים.<br>בלי נוסחאות קסם ובלי קיצורי דרך - תהליך כן ובגובה העיניים, שמאפשר לדברים להתפרק ולהתבהר בקצב הנכון להם.',
      'hero.quote': 'רוב האנשים לא תקועים כי חסר להם ידע. הם תקועים כי חסרה להם בהירות.',
      'hero.cta_wa': 'בואו נדבר',
      'hero.cta_guides': 'לקריאת המדריכים והתכנים',
      'hero.trust1': 'לומד אימון אישי בגישת co-active',
      'hero.trust2': 'כלים מעשיים ללא סיסמאות',
      'hero.trust3': 'בעל ניסיון חיים בבנייה מחדש',
      'hero.trust4': 'מפגשים בקליניקה במרכז הארץ, או בזום - לבחירתכם',

      'pain.eyebrow': 'משהו מזה נשמע מוכר?',
      'pain.title': 'כשהראש עמוס, גם החלטות פשוטות נתקעות',
      'pain.p1': 'עומס מחשבתי ובלבול - ריבוי משימות ורצונות מקשה על הבחנה בין עיקר לטפל',
      'pain.p2': 'קושי להכריע - התלבטויות אינסופיות שמשאירות אותך באותו המקום',
      'pain.p3': 'פול גז בניוטרל - השקעת אנרגיה יומיומית גדולה בלי לראות התקדמות ממשית',
      'pain.p4': 'ברור מה לא עובד - אבל לא ברור לאן להמשיך מכאן',
      'pain.p5': 'פער בין הרצוי למצוי - הבנה מה בשליטתך ובניית צעדים מעשיים',
      'pain.p6': 'פרשנות פנימית מעכבת - לקיחת שליטה על החיים ויצירת הרגלים תומכים',
      'pain.note': 'אלו בדיוק המקומות שבהם חופש הבחירה נבנה מחדש ומתחזק',

      'how.eyebrow': 'התהליך',
      'how.title': 'איך זה עובד',
      'how.lead': 'תהליך מובנה צעד-אחר-צעד, בקצב שלך:',
      'how.step1_t': '1. שיחת היכרות ותיאום ציפיות',
      'how.step1_p': 'הבנת תמונת המצב הנוכחית, בדיקת כימיה הדדית והגדרת מטרות העבודה.',
      'how.step2_t': '2. זיהוי הדפוסים המעכבים',
      'how.step2_p': 'התבוננות בדפוסי חשיבה ורעשים מנטליים, והפרדה בין מה שבידיים שלך למה שלא.',
      'how.step3_t': '3. בחירת כיוון ודרך פעולה',
      'how.step3_p': 'מתוך בהירות פנימית וחופש בחירה, פירוק לולאות התלבטות וקבלת החלטות מיושרות.',
      'how.step4_t': '4. יציאה לפעולה והתמדה',
      'how.step4_p': 'תרגום ההחלטות לצעדים יומיומיים פשוטים, בחינת התקדמות ועיגון הרגלים חדשים.',

      // Mentoring Track
      'how.m_eyebrow': 'תהליך המנטורינג',
      'how.m_title': 'איך זה עובד: מנטורינג לביטחון עצמי',
      'how.m_lead': 'תהליך מעשי ומובנה לבניית עוגנים פנימיים, נוכחות איתנה ופעולה אמיצה:',
      'how.m_step1_t': '1. מיפוי מקורות הספק והביקורת העצמית',
      'how.m_step1_p': 'זיהוי הרגעים שבהם הביטחון נסדק, ופירוק הקולות המקטינים והפרשנויות המעכבות.',
      'how.m_step2_t': '2. בניית עוגנים פנימיים וחוסן',
      'how.m_step2_p': 'חיזוק עמדת הנוכח, פיתוח קבלה עצמית והפרדת הערך העצמי מרעשי רקע של הסביבה.',
      'how.m_step3_t': '3. תרגול נוכחות אסרטיבית והצבת גבולות',
      'how.m_step3_p': 'עבודה על שפת גוף, טונציה, ודיבור ישיר ובטוח בצומתי החלטה ובמערכות יחסים.',
      'how.m_step4_t': '4. פעולה אמיצה במרחבי החיים',
      'how.m_step4_p': 'יציאה למרחבי עשייה חדשים מתוך שקט פנימי, התמודדות עם ביקורת ועיגון ביטחון עצמי יציב.',

      'services.title': 'במה אתם מעוניינים?',
      'services.sub': 'בחרו את התחום שבו תרצו להתקדם, ונתאים את התהליך והתשובות עבורכם:',
      'track.coaching': 'אימון אישי שממוקד בך ובחייך',
      'track.coaching_desc': 'פירוק ערפל, קבלת החלטות מדויקות ויציאה לפעולה מעשית בקצב שלך.',
      'track.mentoring': 'מנטורינג לביטחון עצמי חזק',
      'track.mentoring_desc': 'בניית חוסן אישי, נוכחות פנימית בלתי מעורערת ועמידה איתנה מול אתגרים וספקות.',
      'mentor.sticker': 'מנטור מוסמך לביטחון עצמי',

      'guides.eyebrow': 'מדריכים לעבודה עצמית',
      'guides.title': 'כלים לבהירות ולעשיית סדר בראש',
      'guides.lead': 'דפי עבודה ותרגילים קצרים שיעזרו לך לנקות רעשי רקע ולבחון דברים בנחת. פתוחים לקריאה ולהורדה ישירה:',
      'guides.c1_tag': 'מדריך + דף עבודה',
      'guides.c1_title': 'יציאה מאי-ודאות: מדריך לקבלת החלטות',
      'guides.c1_desc': 'מיפוי אפשרויות, ניקוי רעשים סביבתיים וקבלת החלטות מתוך בהירות וחופש בחירה. כולל דף עבודה אינטראקטיבי שנוח למלא ולשמור.',
      'guides.c1_btn': 'פתיחת המדריך',
      'guides.c2_tag': 'תרגיל כתיבה + טיימר',
      'guides.c2_title': 'פריקה יומית (Brain Dump): לעשות סדר בראש',
      'guides.c2_desc': 'תרגיל פשוט של 10 דקות להורדת העומס מהראש ישירות אל הדף, כדי להבין מה באמת דורש התייחסות כרגע. כולל טיימר כתיבה מובנה.',
      'guides.c2_btn': 'פתיחת המדריך',
      'guides.c3_tag': 'כלי אינטראקטיבי לניהול משימות',
      'guides.c3_title': 'מטריצת אייזנהאוור: תעדוף משימות ועשיית סדר',
      'guides.c3_desc': 'מיון משימות לפי דחיפות וחשיבות, כדי להפסיק לכבות שריפות ולהתמקד במה שבאמת מקדם. כולל לוח עבודה אינטראקטיבי למיון משימות בזמן אמת.',
      'guides.c3_btn': 'פתיחת הכלי',

      'back.home': 'חזרה לאתר',
      'back.guides': 'חזרה למדריכים',
      'guides.help_prompt': 'מרגישים שזקוקים לעזרה במילוי הכלי?',
      'guides.help_btn': 'בואו נדבר',
      'print.btn': 'הדפסה / PDF',

      'bd.tag': 'פרוטוקול היגיינה מנטלית',
      'bd.title': 'כתיבת פריקה יומית <span>(Brain Dump)</span>',
      'bd.lead': 'כתיבת פריקה יומית (Brain Dump) היא <strong>פרוטוקול של היגיינה מנטלית</strong> שמטרתו אחת: <strong>ריקון מכני וחד-כיווני</strong> של עומס קוגניטיבי מהמוח ישירות אל הדף, מתוך ידיעה מוחלטת שהטקסט מיועד להשמדה מיידית מבלי שאיש - כולל אתם - יקרא אותו שוב.',
      'bd.notice_strong': 'כלל ברזל: הפריקה נכתבת אך ורק בכתב יד על גבי נייר אמיתי.',
      'bd.notice_body': 'ללא מסכים, ללא מקלדות וללא אפליקציות פתקים. החיבור הפיזי בין היד, העט, סיבי הנייר וההשלכה לפח הוא מהות הפרוטוקול.',

      'dg.tag': '',
      'dg.title': 'מלשבת על הגדר - ללקחת פיקוד. <span>מדריך מעשי להחזרת השליטה אליך</span>',
      'dg.lead': 'מדריך זה מציע <strong>שלושה שלבים מובנים, בהירים ומעשיים</strong> ליצירת ביטחון פנימי, מעבר מהססנות פאסיבית למנהיגות אישית, <strong>והנעת פעולה אפקטיבית</strong> בצומתי חיים והחלטה.',

      'em.tag': 'כלי אינטראקטיבי &middot; ניהול זמן ותשומת לב',
      'em.title': 'מטריצת אייזנהאוור: <span>תעדוף משימות ועשיית סדר בראש</span>',
      'em.lead': 'דרך פשוטה להפריד בין מה שבאמת דורש טיפול לבין מה שסתם מלחיץ.<br>ממיינים משימות לפי דחיפות וחשיבות, מפסיקים לכבות שריפות ומתמקדים במה שמקדם אותך.',

      'lang.note': 'שים לב: המפגשים עצמם מתקיימים בעברית בלבד.',

      'about.title': 'ממחלה נדירה במוח - לגלות מחדש את חופש הבחירה',
      'about.lead': 'ב-9 ביולי 2018 הייתי עורך דין צעיר בדרך לדיון שגרתי בבית משפט. כעבור שעות אחדות, המציאות נטרפה לחלוטין.',
      'about.p1': 'בגיל 33, ללא שום התראה מוקדמת, חטפתי עשרות אירועים מוחיים ביום אחד. האבחנה: תסמונת סוסאק (Susac syndrome) - מחלה אוטואימונית נדירה, שבה מערכת החיסון תוקפת את כלי הדם במוח. מפרקליט חד שמנהל תיקים, מצאתי את עצמי במחלקת טיפול נמרץ נוירולוגי, עובר ניתוח ביופסיה במוח כשמשפחתי מתפללת שאצא ממנו חי, מחובר לקטטר ולעירויים, ולא מסוגל לעמוד על הרגליים.',
      'about.h2': 'שי-קום: המתנה שחייבה אותי להזיע',
      'about.p2': 'הרופאים הסבירו לי נקודה קריטית: המחלה הזו אמנם אלימה וסוערת, אך היא תחומה בזמן - נמשכת בין שנתיים לארבע שנים, חולפת, ואינה חוזרת. הידיעה הזו הפכה למצפן שלי. הבנתי שזה מצב זמני, ושאני נלחם על החיים שלי כדי לצמוח הכי חזק שאפשר.',
      'about.p3': 'הרופאים הדגישו שהמוח הוא איבר גמיש להפליא - אם קשר עצבי אחד נפגע, אפשר לאמן אותו לייצר מעקפים חדשים. במקום להעביר את הזמן בעירויים, תרגלתי קריאה מהירה מספרי מתח כדי לאתגר את היכולות הקוגניטיביות. במקום לשבת מול הטלוויזיה, אימנתי את עצמי בהליכה במחלקה ובאופני כושר בכל יום.',
      'about.p4': 'פירקתי את המילה שיקום לשניים: ׳שי׳ (מתנה) ו-׳קום׳ (לקום ולעבוד קשה, כי אף אחד לא יעשה את זה במקומי). השיקום היה הזדמנות לבנות את עצמי מחדש. במהלך החודשים האלה הבנתי שאסף שלפני המחלה כבר לא קיים, ואין לי כוונה להחזיר אותו. השלתי את מה שלא היה חשוב, הפסקתי להתעסק באיך אני נתפס בעיני אחרים, ובניתי גרסה שקולה, ממוקדת וחזקה הרבה יותר.',
      'about.h3': 'מעורך דין של תיקים - לשותף שלך',
      'about.p5': 'תמיד בער בי הרצון לעזור לאנשים, וזה מה שמשך אותי במקור לעריכת דין. אבל המשבר הזה שינה את סדרי העדיפויות שלי מהיסוד. הבנתי שלעולם המשפט אני כבר לא חוזר. לא רציתי עוד לנהל מאבקים דרך ניירת מנוכרת ומסמכים משפטיים - רציתי קשר אמיתי, חי, לפגוש את האדם שמולי עין בעין.',
      'about.p6': 'ההחלטה לבנות את עצמך מחדש לא חייבת להגיע ממחלה או ממשבר שנכפה עליך. היא יכולה להגיע מקריירה שדורכת במקום, מעומס שמציף הכל, או פשוט מההבנה שהכיוון הנוכחי כבר לא מתאים לך.',
      'about.p7': 'התפקיד שלי בליווי הוא לא לתקן אף אחד - אלא להביא הסתכלות מפוכחת, לשאול את השאלות שמפרקות את הרעש בראש, ולעזור לך לבנות צעדים מעשיים קדימה, בקצב שלך.',
      'about.notice_title': 'לקראת פתיחת הקליניקה',
      'about.notice_p1': 'אני נמצא כרגע בתהליך ההכשרה, והיומן ייפתח לקבלת מתאמנים בהמשך.',
      'about.notice_p2': 'אם הסיפור או הגישה כאן דיברו אליך, ותרצה שאעדכן אותך אישית כשהקליניקה תיפתח לפגישות - אפשר פשוט לכתוב לי הודעה קצרה.',
      'about.cta': 'הודעה ישירה בוואטסאפ',
      'about.cert_title': 'הקליניקה פעילה ומקבלת מתאמנים.',
      'about.cert_desc': 'מפגשים אישיים להתמודדות עם המקומות שבהם אתם תקועים. בקליניקה במרכז הארץ או בזום.',
      'about.cert_cta': 'לתיאום שיחת התאמה ראשונה ללא עלות',
      'about.credentials_btn': 'תעודות והסמכות',

      'faq.eyebrow': 'לפני שמתחילים',
      'faq.title': 'שאלות שחוזרות אצל רוב האנשים',
      'faq.q1': 'מה זו גישת האימון הקו-אקטיבי (Co-Active)?',
      'faq.a1': 'גישת אימון בינלאומית מובילה הרואה באדם שלם, בעל תושייה ויכולת טבעית למצוא את תשובותיו. המאמן אינו "יועץ שמחלק הוראות", אלא שותף מחויב שמאתגר, מאיר נקודות עיוורות, ומסייע לבנות מעקפים מעשיים סביב מכשולים ופחדים.',
      'faq.q2': 'מתי הקליניקה נפתחת רשמית לקבלת מתאמנים?',
      'faq.a2': 'הקליניקה תיפתח לקבלת מתאמנים בהמשך, עם סיום תהליך ההכשרה. עד אז, אני מקדיש את הזמן ללימוד מעמיק, כתיבה, ושיתוף תובנות וכלים מעשיים כאן באתר.',
      'faq.q3': 'איך אפשר להעמיק ולהיתרם מהתכנים כבר עכשיו?',
      'faq.a3': 'ניתן לקרוא ולהוריד את המדריכים הדיגיטליים במתנה (מוסיף מדריכים נוספים כל הזמן), וכן להצטרף לעדכונים בוואטסאפ שבהם אני משתף שאלות למחשבה, תובנות על חוסן אישי, ועדכון ראשוני עם פתיחת יומן הקליניקה.',
      'faq.q4': 'האם התפיסה והכלים מתאימים גם לאתגרים בעסק ובקריירה?',
      'faq.a4': 'בהחלט. כעורך דין לשעבר וכעצמאי, הדילמות העסקיות והאישיות שלובות זו בזו. פירוק רעשים, התמודדות עם שינויים פתאומיים ובניית תוכנית פעולה מעשית הם עקרונות חיוניים לכל בעל עסק או מנהל.',
      'faq.q5': 'באיזו שפה מועברים התכנים?',
      'faq.a5': 'כל התכנים והאימונים העתידיים מתקיימים בעברית בלבד.',

      'faq.cq1': 'מה זה בעצם אימון לבהירות?',
      'faq.ca1': 'תהליך שיחה ממוקד שבו מפרקים יחד את מה שמעורפל - דילמה, עומס או תחושת תקיעות - עד שנשארת תמונה ברורה והחלטה שאפשר לפעול לפיה.',
      'faq.cq2': 'מה קורה בשיחת ההתאמה?',
      'faq.ca2': 'שיחה קצרה, ללא עלות. אתה מספר מה מביא אותך, אני שואל כמה שאלות, ויחד בודקים אם התהליך מתאים ואיזו חבילה נכונה לך. אין שום התחייבות.',
      'faq.cq3': 'איזו חבילה מתאימה לי?',
      'faq.ca3': 'להתנסות ראשונה - חודש אחד. לדילמה או מהלך שצריך להכריע ולהוציא לפועל - שלושה חודשים, וזו הבחירה של רוב האנשים. לשינוי גדול עם ליווי לאורך כל הדרך - שישה חודשים.',
      'faq.cq4': 'מה כולל המענה בוואטסאפ?',
      'faq.ca4': 'בין המפגשים אפשר לכתוב בהודעות טקסט בוואטסאפ בימים א׳-ה׳ בין 15:00 ל-20:00, לשאלה קצרה, התלבטות רגעית או עדכון. זה לא מחליף מפגש, אבל שומר על הרצף.',
      'faq.cq5': 'איך משלמים?',
      'faq.ca5': 'לא באתר. אחרי שיחת ההתאמה, אם החלטנו להתחיל, סוגרים יחד את אופן התשלום. חבילות 3 ו-6 חודשים משולמות בתשלומים חודשיים שווים.',
      'faq.cq6': 'האם זה מתאים גם לעסק שלי?',
      'faq.ca6': 'כן. חלק גדול מהמתאמנים הם עצמאים ובעלי עסקים, והדילמות שלהם ממילא מערבבות חיים ועסק.',
      'faq.cq7': 'באיזו שפה מתקיימים המפגשים?',
      'faq.ca7': 'המפגשים מתקיימים בעברית בלבד. האתר זמין בשש שפות כדי שכל אחד יוכל להבין מה התהליך כולל, אך האימון עצמו מתנהל בעברית.',

      // Mentoring FAQs
      'faq.mq1': 'מה ההבדל בין אימון אישי לבין מנטורינג לביטחון עצמי?',
      'faq.ma1': 'אימון מתמקד בפירוק ערפל וקבלת החלטות סביב דילמה או מטרה. מנטורינג לביטחון עצמי מתמקד ספציפית בבניית תחושת מסוגלות, נוכחות פנימית והתמודדות עם פחדים וספק עצמי, תוך העברת כלים וניסיון חיים בבנייה מחדש.',
      'faq.mq2': 'האם ביטחון עצמי הוא תכונה מולדת או מיומנות שניתן לרכוש?',
      'faq.ma2': 'ביטחון עצמי הוא שריר מנטלי שניתן לאמן ולחזק. המוח הוא איבר גמיש להפליא, וכפי שניתן לפתח מעקפים עצביים חדשים, כך ניתן לאמן את התודעה לעבור מביקורת עצמית משתקת לעמדה בטוחה ויציבה.',
      'faq.mq3': 'למי מתאים המנטורינג לביטחון עצמי?',
      'faq.ma3': 'למי שמרגיש שתסמונת המתחזה, היסוסים, פחד מכישלון או שיפוטיות פנימית מונעים ממנו להתבטא בעבודה, במערכות יחסים או בצומתי החלטה משמעותיים.',
      'faq.mq4': 'מה כולל תהליך המנטורינג?',
      'faq.ma4': 'מפגשים אישיים ממוקדים, תרגילי שטח מעשיים לבניית אסרטיביות, וליווי צמוד להטמעת שינוי התנהגותי ותודעתי בקצב שלך.',
      'faq.mq5': 'באיזו שפה מתקיימים מפגשי המנטורינג?',
      'faq.ma5': 'המפגשים מתקיימים בעברית בלבד.',

      'contact.eyebrow': 'יצירת קשר',
      'contact.title': 'מוזמנים להיות בקשר',
      'contact.lead': 'לשאלות, מחשבות, תגובות על המדריכים או הצטרפות לקריאת התכנים השוטפים וקבלת עדכון עם פתיחת יומן הקליניקה - מוזמנים לכתוב לי ישירות.',
      'contact.btn': 'שליחת הודעה ישירה בוואטסאפ',
      'contact.sub': 'מענה אישי בימים א׳-ה׳ · זמינות בהודעות וואטסאפ',
      'wa.talk_text': 'היי אסף, הגעתי מכפתור "בואו נדבר" מהאתר שלך',

      // Footer
      'foot.tagline': 'מתקיעות - לפעולה',
      'foot.precert_desc': 'תובנות וכלים מעשיים על בחירה, התמודדות עם שינוי וחוסן אישי. לקראת פתיחת הקליניקה לאימון אישי.',
      'foot.cert_desc': 'אימון אישי לבהירות בחיים ובעסקים.',
      'foot.disclaimer': 'האימון אינו מהווה טיפול פסיכולוגי, פסיכיאטרי או ייעוץ רפואי, ואינו תחליף לייעוץ מקצועי כזה.',
      'foot.suitability_note': 'השירותים המוצעים באתר אינם למי שמחפש פתרונות קסם חיצוניים שנועדו להחליף עבודה עצמית גם מעבר לשעות בקליניקה.',
      'foot.rights': 'כל הזכויות שמורות.',
      'foot.privacy': 'מדיניות פרטיות',
      'foot.a11y': 'הצהרת נגישות',
      'foot.suitability': 'למי השירותים אינם מתאימים',
      'nav.suitability': 'למי השירותים אינם מתאימים',
      'foot.whatsapp': 'וואטסאפ: 054-4601984'
    },

    en: {
      'brand.name': 'Asaf Moran',
      'brand.tagline': 'From stuckness - to action',
      'skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.how': 'How It Works',
      'nav.guides': 'Guides',
      'nav.packages': 'Packages',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.talk': "Let's Talk",
      'nav.fit_call': 'Intro Call',
      'nav.services': 'Strong Self-Confidence Mentoring Services',
      'nav.videos': 'Video Library',
      'hero.trust_mentor': 'Strong Self-Confidence Mentor',

      'hero.badge': 'Personal coaching training program & sharing my journey',
      'hero.title': 'Step out of the haze. <span class="hl">Decide.</span> And take action.',
      'hero.sub': 'One-on-one sessions for navigating points where you feel stuck.<br>No magic formulas, no shortcuts - an honest, eye-to-eye process allowing clarity to emerge at its own pace.',
      'hero.quote': 'Most people are not stuck because they lack knowledge. They are stuck because they lack clarity.',
      'hero.cta_wa': "Let's Talk",
      'hero.cta_guides': 'Read Guides & Resources',
      'hero.trust1': 'Studying Co-Active personal coaching',
      'hero.trust2': 'Practical tools, no empty slogans',
      'hero.trust3': 'Real-world experience in rebuilding life',
      'hero.trust4': 'Meetings at clinic in central Israel or via Zoom',

      'pain.eyebrow': 'Does any of this sound familiar?',
      'pain.title': 'When the mind is overloaded, even simple choices freeze',
      'pain.p1': 'Mental overload - so many tasks and desires, hard to separate signal from noise',
      'pain.p2': 'Indecision - endless hesitations keeping you stuck in the same place',
      'pain.p3': 'Full gas in neutral - feeling active all day without seeing real progress',
      'pain.p4': 'Clear on what did not work - but unclear on where to head next',
      'pain.p5': 'Gap between desires and reality - understanding what is in your control and taking steps',
      'pain.p6': 'Inner critical narrative - taking control of life and creating supportive habits',
      'pain.note': 'These are precisely the places where freedom of choice is rebuilt and strengthened',

      'how.eyebrow': 'The Process',
      'how.title': 'How It Works',
      'how.lead': 'A structured step-by-step process, at your own pace:',
      'how.step1_t': '1. Introductory Conversation & Expectations',
      'how.step1_p': 'Understanding where things currently stand, ensuring mutual rapport, and defining goals.',
      'how.step2_t': '2. Identifying What Holds You Back',
      'how.step2_p': 'Examining thought patterns and mental noise, separating what is in your hands from what is not.',
      'how.step3_t': '3. Choosing Direction',
      'how.step3_p': 'Out of genuine clarity and free choice, breaking indecision loops and making aligned decisions.',
      'how.step4_t': '4. Taking Action & Consistency',
      'how.step4_p': 'Translating decisions into simple daily steps, evaluating progress, and anchoring new habits.',

      // Mentoring Track
      'how.m_eyebrow': 'The Mentoring Process',
      'how.m_title': 'How It Works: Mentoring for Self-Confidence',
      'how.m_lead': 'A practical, structured process for building inner anchors, unshakeable presence, and courageous action:',
      'how.m_step1_t': '1. Mapping Sources of Doubt and Self-Criticism',
      'how.m_step1_p': 'Identifying the moments where confidence falters, and dismantling diminishing voices and limiting interpretations.',
      'how.m_step2_t': '2. Building Inner Anchors and Resilience',
      'how.m_step2_p': 'Strengthening present posture, fostering self-acceptance, and detaching personal self-worth from background noise.',
      'how.m_step3_t': '3. Practicing Assertive Presence and Boundaries',
      'how.m_step3_p': 'Working on body language, vocal tone, and direct, confident communication in decision crossroads and relationships.',
      'how.m_step4_t': '4. Courageous Action in Real Life',
      'how.m_step4_p': 'Stepping into new action domains with inner calm, standing strong against criticism, and anchoring enduring confidence.',

      'services.title': 'What are you interested in?',
      'services.sub': 'Choose the area you wish to develop, and we will align the process and answers for you:',
      'track.coaching': 'Personal coaching focused on you and your life',
      'track.coaching_desc': 'Cutting through haze, making aligned decisions, and taking practical steps at your own pace.',
      'track.mentoring': 'Mentoring for strong self-confidence',
      'track.mentoring_desc': 'Building inner resilience, unshakeable presence, and standing firm through challenges and doubts.',
      'mentor.sticker': 'Certified Self-Confidence Mentor',

      'guides.eyebrow': 'Self-Work Guides',
      'guides.title': 'Tools for Clarity & Mental Organization',
      'guides.lead': 'Worksheets and concise exercises to filter background noise and reflect calmly. Open for direct reading:',
      'guides.c1_tag': 'Guide + Worksheet',
      'guides.c1_title': 'Navigating Uncertainty: Decision Making Guide',
      'guides.c1_desc': 'Mapping alternatives, clearing external noise, and deciding with clarity. Includes interactive worksheet.',
      'guides.c1_btn': 'Open Guide',
      'guides.c2_tag': 'Writing Exercise + Timer',
      'guides.c2_title': 'Daily Brain Dump: Decluttering the Mind',
      'guides.c2_desc': 'A simple 10-minute exercise to offload mental weight directly onto paper. Includes built-in timer.',
      'guides.c2_btn': 'Open Guide',
      'guides.c3_tag': 'Interactive Task Management Tool',
      'guides.c3_title': 'Eisenhower Matrix: Prioritizing & Organization',
      'guides.c3_desc': 'Sorting tasks by urgency and importance to stop firefighting and focus on what moves you forward.',
      'guides.c3_btn': 'Open Tool',

      'back.home': 'Back to Site',
      'back.guides': 'Back to Guides',
      'guides.help_prompt': 'Feel like you need help filling out this tool?',
      'guides.help_btn': "Let's Talk",
      'print.btn': 'Print / PDF',

      'bd.tag': 'Daily Mental Hygiene Protocol',
      'bd.title': 'Daily Brain Dump <span>(Decluttering the Mind)</span>',
      'bd.lead': 'A 10-minute mechanical offload of cognitive burden from the mind directly onto paper. One-way, uncensored, and meant for immediate disposal without anyone re-reading it.',
      'bd.notice_strong': 'Golden Rule: The brain dump is written strictly by hand on real paper.',
      'bd.notice_body': 'No screens, no keyboards, and no notes apps. The physical connection between the hand, pen, paper fibers, and tossing it into the trash is the essence of the protocol.',

      'dg.tag': '',
      'dg.title': 'From Sitting on the Fence - To Taking Command. <span>A Practical Guide to Regaining Control</span>',
      'dg.lead': 'Three structured, practical steps to cultivate inner certainty, move from avoidance to presence, and trigger decisive action.',

      'em.tag': 'Interactive Tool &middot; Attention & Time Management',
      'em.title': 'Eisenhower Matrix: <span>Prioritizing Tasks & Mental Clarity</span>',
      'em.lead': 'A simple way to separate what truly matters from what just causes stress. Sort by urgency and importance to focus on real progress.',

      'lang.note': 'Please note: Coaching sessions are conducted in Hebrew only.',

      'about.title': 'From a Rare Brain Disease - To Rediscovering Freedom of Choice',
      'about.lead': 'On July 9, 2018, I was a young lawyer on my way to a routine court session. Hours later, reality turned completely upside down.',
      'about.p1': 'At age 33, with no warning, I experienced dozens of micro-strokes in a single day. The diagnosis: Susac syndrome - an extremely rare autoimmune illness where the immune system attacks brain microvessels. From an ambitious attorney handling cases, I found myself in neuro-ICU undergoing brain biopsy while my family prayed for my survival, connected to IVs and unable to stand.',
      'about.h2': 'Rehabilitation: The Gift That Demanded Relentless Effort',
      'about.p2': 'Doctors gave me a critical insight: turbulent as this illness is, it is self-limiting - running 2 to 4 years, subsiding, and never recurring. That knowledge became my compass. I knew it was temporary, and that I was fighting to emerge as strong and grounded as possible.',
      'about.p3': 'They emphasized that the brain is extraordinarily neuroplastic. If a neural pathway is disrupted, it can be trained to establish new detours. Instead of passing time idly during infusions, I practiced rapid reading to challenge cognitive faculties, and walked the department corridors and exercise bikes daily.',
      'about.p4': 'Rehabilitation became an opportunity to rebuild myself from within. During those months I realized that the Asaf from before no longer existed, and I had no wish to bring him back. I shed trivialities, stopped obsessing over external perceptions, and built a far more centered, resilient, and deliberate version of myself.',
      'about.h3': 'From a Lawyer Managing Files - To Your Committed Partner',
      'about.p5': 'A deep drive to help people originally drew me to the legal profession. But this crisis fundamentally shifted my priorities. I knew I would not return to the courtroom. I no longer wanted disputes through cold legal paperwork - I wanted genuine, live, eye-to-eye connection.',
      'about.p6': 'The decision to rebuild your life does not have to stem from forced crisis or disease. It can arise from a career plateau, overwhelming clutter, or simply realizing that your current direction no longer fits who you are.',
      'about.p7': 'My role in coaching is not to "fix" anyone - but to bring an unvarnished perspective, ask the questions that dismantle mental noise, and help you forge actionable steps forward at your own pace.',
      'about.notice_title': 'Ahead of Clinic Opening',
      'about.notice_p1': 'I am currently completing my certification process, and calendar bookings will open subsequently.',
      'about.notice_p2': 'If this story or approach resonates with you and you would like an update when appointments open, feel free to drop me a brief message.',
      'about.cta': 'Direct WhatsApp Message',
      'about.cert_title': 'The clinic is active and accepting trainees.',
      'about.cert_desc': 'Personal sessions to overcome where you feel stuck. Available at central Israel clinic or via Zoom.',
      'about.cert_cta': 'Schedule an initial free fit call',
      'about.credentials_btn': 'Credentials & Certifications',

      'faq.eyebrow': 'Before We Begin',
      'faq.title': 'Common Questions',
      'faq.q1': 'What is the Co-Active coaching model?',
      'faq.a1': 'A world-renowned coaching model viewing individuals as naturally creative, resourceful, and whole. The coach is not an external advisor giving orders, but a committed partner illuminating blind spots and co-creating practical detours around obstacles and fear.',
      'faq.q2': 'When does the clinic officially open for trainees?',
      'faq.a2': 'The clinic will open for appointments following completion of the training program. Until then, my time is devoted to study, writing, and sharing practical tools here.',
      'faq.q3': 'How can I benefit from the resources right now?',
      'faq.a3': 'You can freely read and download the digital guides (new guides are added all the time), and join my WhatsApp broadcast where I share reflective prompts, resilience insights, and opening notices.',
      'faq.q4': 'Do these principles apply to business and career challenges?',
      'faq.a4': 'Absolutely. As a former attorney and self-employed professional, business and personal dilemmas are intertwined. Filtering noise, adapting to abrupt changes, and executing action plans are vital for any founder or executive.',
      'faq.q5': 'In what language are sessions held?',
      'faq.a5': 'All sessions and coaching processes are conducted in Hebrew only.',

      'faq.cq1': 'What is Clarity Coaching?',
      'faq.ca1': 'A focused dialogue process where we dismantle mental fog - indecision, overwhelm, or feeling stuck - until a clear picture and actionable path emerge.',
      'faq.cq2': 'What happens during the fit call?',
      'faq.ca2': 'A brief, complimentary call. You share what brings you, I ask a few clarifying questions, and together we see if the process aligns. Zero obligation.',
      'faq.cq3': 'Which package suits me best?',
      'faq.ca3': 'For a first trial - 1 month. For a distinct dilemma to resolve and execute - 3 months. For profound, long-term guided transformation - 6 months.',
      'faq.cq4': 'What is included in WhatsApp support?',
      'faq.ca4': 'Between sessions, you can message on WhatsApp on weekdays 15:00-20:00 for quick questions or brief updates, keeping momentum alive.',
      'faq.cq5': 'How is payment processed?',
      'faq.ca5': 'Not on the site. Following the fit call and mutual agreement, payment details are arranged, payable in equal monthly installments.',
      'faq.cq6': 'Is this suitable for my business?',
      'faq.ca6': 'Yes. Many clients are independent professionals and entrepreneurs whose personal and commercial decisions are closely linked.',
      'faq.cq7': 'In what language are sessions conducted?',
      'faq.ca7': 'Sessions are held in Hebrew only. The site is multilingual for broad understanding, but coaching takes place in Hebrew.',

      // Mentoring FAQs
      'faq.mq1': 'What is the difference between personal coaching and self-confidence mentoring?',
      'faq.ma1': 'Coaching focuses on clearing haze and making aligned choices. Mentoring for self-confidence specifically focuses on building self-efficacy, inner presence, and overcoming fear and self-doubt, drawing on real life-rebuilding experience.',
      'faq.mq2': 'Is self-confidence an innate trait or a learnable skill?',
      'faq.ma2': 'Self-confidence is a mental muscle that can be trained and fortified. The brain is remarkably adaptable; just as neural reroutes can be forged, so can the mind be trained to shift from paralyzing self-criticism to steady grounding.',
      'faq.mq3': 'Who is self-confidence mentoring suitable for?',
      'faq.ma3': 'For anyone who feels that imposter syndrome, hesitation, fear of failure, or harsh self-judgment is holding them back in their work, relationships, or major life crossroads.',
      'faq.mq4': 'What does the mentoring process include?',
      'faq.ma4': 'Targeted one-on-one sessions, real-world assertiveness exercises, and close guidance to integrate cognitive and behavioral growth at your own pace.',
      'faq.mq5': 'In what language are mentoring sessions held?',
      'faq.ma5': 'Sessions are held in Hebrew only.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Feel Free to Reach Out',
      'contact.lead': 'For questions, thoughts, guide feedback or updates when clinic appointment booking opens - feel free to write me directly.',
      'contact.btn': 'Direct WhatsApp Message',
      'contact.sub': 'Personal response Sun-Thu · Available via WhatsApp messages',
      'wa.talk_text': 'Hi Asaf, I reached out via the "Let\'s Talk" button on your site',

      // Footer
      'foot.tagline': 'From stuckness - to action',
      'foot.precert_desc': 'Practical insights and tools on choice, dealing with change, and personal resilience. Ahead of clinic opening.',
      'foot.cert_desc': 'Personal coaching for clarity in life and business.',
      'foot.disclaimer': 'Coaching does not constitute psychological, psychiatric, or medical treatment, and is not a substitute for professional counsel.',
      'foot.suitability_note': 'The services offered on this site are not for those seeking external magic solutions intended to replace self-work beyond clinic hours.',
      'foot.rights': 'All rights reserved.',
      'foot.privacy': 'Privacy Policy',
      'foot.a11y': 'Accessibility Statement',
      'foot.suitability': 'Who the services are not for',
      'nav.suitability': 'Who the services are not for',
      'foot.whatsapp': 'WhatsApp: 054-4601984'
    },

    ru: {
      'brand.name': 'Асаф Моран',
      'brand.tagline': 'От застоя - к действию',
      'skip': 'Перейти к основному содержанию',
      'nav.home': 'Главная',
      'nav.about': 'Обо мне',
      'nav.how': 'Как это работает',
      'nav.guides': 'Руководства',
      'nav.packages': 'Пакеты',
      'nav.faq': 'Вопросы и ответы',
      'nav.contact': 'Контакты',
      'nav.talk': 'Давайте поговорим',
      'nav.fit_call': 'Вводная беседа',
      'nav.services': 'Услуги менторинга сильной уверенности в себе',
      'nav.videos': 'Видеотека',
      'hero.trust_mentor': 'Ментор сильной уверенности в себе',

      'hero.badge': 'Программа подготовки коуча и история моего пути',
      'hero.title': 'Выйти из тумана. <span class="hl">Решить.</span> Действовать.',
      'hero.sub': 'Индивидуальные сессии для преодоления внутренних тупиков.<br>Без волшебных формул и коротких путей - честный и открытый диалог.',
      'hero.quote': 'Большинство людей застревают не из-за нехватки знаний. Они застревают из-за нехватки ясности.',
      'hero.cta_wa': 'Давайте поговорим',
      'hero.cta_guides': 'Руководства и материалы',
      'hero.trust1': 'Обучение коучингу по методу Co-Active',
      'hero.trust2': 'Практические инструменты без пустых лозунгов',
      'hero.trust3': 'Личный жизненный опыт восстановления',
      'hero.trust4': 'Встречи в клинике в центре Израиля или в Zoom',

      'pain.eyebrow': 'Знакомо ли вам что-то из этого?',
      'pain.title': 'Когда голова перегружена, даже простые решения буксуют',
      'pain.p1': 'Умственная перегрузка - сложно отличить главное от второстепенного',
      'pain.p2': 'Трудности с выбором - бесконечные сомнения, удерживающие на месте',
      'pain.p3': 'Газ в пол на нейтралке - много усилий без реального прогресса',
      'pain.p4': 'Понятно, что не работает - но неясно, куда двигаться дальше',
      'pain.p5': 'Разрыв между желаемым и действительным - определение зоны контроля',
      'pain.p6': 'Внутренняя критика - взятие контроля и создание поддерживающих привычек',
      'pain.note': 'Именно в этих точках восстанавливается и крепнет свобода выбора',

      'how.eyebrow': 'Процесс',
      'how.title': 'Как это работает',
      'how.lead': 'Пошаговый процесс в вашем темпе:',
      'how.step1_t': '1. Вводная беседа и согласование ожиданий',
      'how.step1_p': 'Оценка текущей ситуации, проверка взаимопонимания и постановка целей.',
      'how.step2_t': '2. Выявление сдерживающих паттернов',
      'how.step2_p': 'Анализ мыслительных привычек и разделение подконтрольного от неподконтрольного.',
      'how.step3_t': '3. Выбор направления',
      'how.step3_p': 'Принятие выверенных решений из состояния ясности и свободы выбора.',
      'how.step4_t': '4. Действие и постоянство',
      'how.step4_p': 'Перевод решений в простые ежедневные шаги и закрепление новых привычек.',

      // Mentoring Track
      'how.m_eyebrow': 'Процесс менторинга',
      'how.m_title': 'Как это работает: Менторинг уверенности в себе',
      'how.m_lead': 'Практичный структурированный процесс для обретения внутренней опоры и уверенных действий:',
      'how.m_step1_t': '1. Выявление источников сомнений и самокритики',
      'how.m_step1_p': 'Определение моментов, где уверенность дает сбой, и устранение принижающих внутренних голосов.',
      'how.m_step2_t': '2. Формирование внутренних опор и стойкости',
      'how.m_step2_p': 'Укрепление самопринятия и отделение собственной ценности от внешнего фонового шума.',
      'how.m_step3_t': '3. Практика ассертивного присутствия и границ',
      'how.m_step3_p': 'Работа с языком тела, голосом и прямым уверенным общением в ключевых жизненных ситуациях.',
      'how.m_step4_t': '4. Смелые действия в реальной жизни',
      'how.m_step4_p': 'Выход в новые сферы деятельности из состояния внутреннего спокойствия и закрепление стабильной уверенности.',

      'services.title': 'Что вас интересует?',
      'services.sub': 'Выберите направление для развития, и мы адаптируем процесс и ответы для вас:',
      'track.coaching': 'Индивидуальный коучинг, сфокусированный на вас и вашей жизни',
      'track.coaching_desc': 'Выход из тумана, принятие точных решений и практические шаги в вашем темпе.',
      'track.mentoring': 'Менторинг для непоколебимой уверенности в себе',
      'track.mentoring_desc': 'Построение личной стойкости, глубокого внутреннего присутствия и преодоление сомнений.',
      'mentor.sticker': 'Сертифицированный ментор уверенности',

      'guides.eyebrow': 'Материалы для самостоятельной работы',
      'guides.title': 'Инструменты для ясности и порядка в мыслях',
      'guides.lead': 'Рабочие листы и короткие упражнения для спокойного анализа:',
      'guides.c1_tag': 'Руководство + рабочий лист',
      'guides.c1_title': 'Выход из неопределенности: принятие решений',
      'guides.c1_desc': 'Анализ вариантов, отсеивание шума и осознанный выбор. Включает интерактивный бланк.',
      'guides.c1_btn': 'Открыть руководство',
      'guides.c2_tag': 'Письменная практика + таймер',
      'guides.c2_title': 'Ежедневная разгрузка (Brain Dump): наводим порядок',
      'guides.c2_desc': '10-минутное упражнение для переноса мыслей из головы на бумагу с встроенным таймером.',
      'guides.c2_btn': 'Открыть руководство',
      'guides.c3_tag': 'Интерактивный инструмент',
      'guides.c3_title': 'Матрица Эйзенхауэра: приоритизация задач',
      'guides.c3_desc': 'Сортировка по срочности и важности, чтобы сфокусироваться на главном.',
      'guides.c3_btn': 'Открыть инструмент',

      'back.home': 'Назад на сайт',
      'back.guides': 'Назад к руководствам',
      'guides.help_prompt': 'Нужна помощь в заполнении инструмента?',
      'guides.help_btn': 'Давайте поговорим',
      'print.btn': 'Печать / PDF',

      'bd.tag': 'Протокол ментальной гигиены',
      'bd.title': 'Ежедневная разгрузка <span>(Brain Dump)</span>',
      'bd.lead': 'Механический 10-минутный сброс мыслей на бумагу без фильтров и перечитывания, с последующим уничтожением листа.',
      'bd.notice_strong': 'Золотое правило: пишите исключительно от руки на настоящей бумаге.',
      'bd.notice_body': 'Без экранов и приложений. Физический контакт ручки с бумагой и последующее выбрасывание - основа практики.',

      'dg.tag': '',
      'dg.title': 'От выжидания - к управлению. <span>Практическое руководство по возвращению контроля</span>',
      'dg.lead': 'Три практических шага для обретения внутренней уверенности и перехода к действиям на жизненных перекрестках.',

      'em.tag': 'Интерактивный инструмент &middot; Управление вниманием',
      'em.title': 'Матрица Эйзенхауэра: <span>Приоритизация задач</span>',
      'em.lead': 'Простой способ отделить главное от того, что создает иллюзию занятости. Сортируйте дела по срочности и важности.',

      'lang.note': 'Обратите внимание: встречи проводятся только на иврите.',

      'about.title': 'От редкой болезни мозга - к открытию свободы выбора',
      'about.lead': '9 июля 2018 года я был молодым адвокатом по пути в суд. Спустя считанные часы моя жизнь полностью перевернулась.',
      'about.p1': 'В 33 года без симптомов я перенес десятки микроинсультов за сутки. Диагноз: синдром Сусака - редчайшее аутоиммунное заболевание сосудов мозга. Из зала суда я попал в реанимацию, перенес биопсию мозга и учился заново ходить.',
      'about.h2': 'Восстановление: шанс построить себя заново',
      'about.p2': 'Врачи подчеркнули главное: болезнь тяжелая, но ограничена во времени (2-4 года) и не возвращается. Это стало моим ориентиром.',
      'about.p3': 'Мозг невероятно пластичен. Вместо пассивного ожидания на капельницах я ежедневно тренировал память, читал и занимался физкультурой.',
      'about.p4': 'Реабилитация стала возможностью переосмыслить все. Я отказался от лишнего, перестал оглядываться на чужие мнения и стал намного сильнее.',
      'about.h3': 'От юридических дел - к живому диалогу',
      'about.p5': 'Желание помогать людям привело меня в юриспруденцию, но кризис изменил приоритеты. Я выбрал живую поддержку вместо судебных бумаг.',
      'about.p6': 'Перестройка жизни не обязательно должна начинаться с болезни. Толчком может стать тупик в карьере или ощущение, что текущий путь себя исчерпал.',
      'about.p7': 'Моя задача - помочь вам отделить главное от фонового шума и выстроить конкретные шаги в вашем темпе.',
      'about.notice_title': 'В преддверии открытия клиники',
      'about.notice_p1': 'Сейчас я завершаю программу подготовки, запись откроется позже.',
      'about.notice_p2': 'Если мой подход вам близок и вы хотите получить уведомление об открытии записи - напишите мне короткое сообщение.',
      'about.cta': 'Прямое сообщение в WhatsApp',
      'about.cert_title': 'Клиника работает и принимает клиентов.',
      'about.cert_desc': 'Индивидуальные сессии в клинике в центре Израиля или в Zoom.',
      'about.cert_cta': 'Записаться на бесплатную вводную беседу',
      'about.credentials_btn': 'Сертификаты и квалификации',

      'faq.eyebrow': 'Перед началом',
      'faq.title': 'Частые вопросы',
      'faq.q1': 'Что такое метод Co-Active коучинга?',
      'faq.a1': 'Ведущий международный подход, видящий в человеке цельную личность. Коуч помогает обнаружить слепые зоны и выстроить практические пути обхода препятствий.',
      'faq.q2': 'Когда откроется запись в клинику?',
      'faq.a2': 'Запись откроется после завершения программы подготовки. Сейчас я делюсь полезными материалами на сайте.',
      'faq.q3': 'Как можно воспользоваться материалами уже сейчас?',
      'faq.a3': 'Вы можете бесплатно скачать практические руководства на сайте и присоединиться к моим обновлениям.',
      'faq.q4': 'Подходят ли эти инструменты для бизнеса?',
      'faq.a4': 'Безусловно. Как бывший юрист и предприниматель, я знаю, как тесно связаны бизнес и личные решения.',
      'faq.q5': 'На каком языке проводятся встречи?',
      'faq.a5': 'Все консультации и сессии проходят только на иврите.',

      'faq.cq1': 'Что такое коучинг для ясности?',
      'faq.ca1': 'Целенаправленный диалог, в котором мы разбираем туман и неопределенность, приходя к четкому решению и плану действий.',
      'faq.cq2': 'Что происходит на вводной беседе?',
      'faq.ca2': 'Короткий бесплатный разговор без обязательств, где мы знакомимся и обсуждаем ваши задачи.',
      'faq.cq3': 'Какой пакет мне подойдет?',
      'faq.ca3': 'Для пробы - 1 месяц. Для решения конкретной задачи - 3 месяца. Для глубокой трансформации - 6 месяцев.',
      'faq.cq4': 'Что включает поддержка в WhatsApp?',
      'faq.ca4': 'Возможность задать короткий вопрос или поделиться апдейтом в будние дни между сессиями.',
      'faq.cq5': 'Как производится оплата?',
      'faq.ca5': 'Не на сайте. После вводной беседы мы договариваемся об условиях с возможностью ежемесячной оплаты.',
      'faq.cq6': 'Подходит ли это для моего бизнеса?',
      'faq.ca6': 'Да, многие клиенты - предприниматели, чьи рабочие и личные вопросы тесно переплетены.',
      'faq.cq7': 'На каком языке проводятся встречи?',
      'faq.ca7': 'Встречи проводятся только на иврите. Сайт многоязычен для информации, но процесс идет на иврите.',

      // Mentoring FAQs
      'faq.mq1': 'В чем разница между личным коучингом и менторингом уверенности в себе?',
      'faq.ma1': 'Коучинг направлен на рассеивание тумана и принятие решений. Менторинг уверенности сфокусирован именно на преодолении страхов и формировании твердой внутренней опоры на основе реального опыта восстановления.',
      'faq.mq2': 'Уверенность в себе - врожденное свойство или навык?',
      'faq.ma2': 'Уверенность в себе - это ментальная мышца, которую можно тренировать. Мозг невероятно пластичен: так же, как формируются новые нейронные пути, сознание можно перестроить от парализующей самокритики к уверенности.',
      'faq.mq3': 'Кому подходит менторинг уверенности?',
      'faq.ma3': 'Тем, кому синдром самозванца, сомнения или страх ошибки мешают проявлять себя на работе, в отношениях или на жизненных перекрестках.',
      'faq.mq4': 'Что включает процесс менторинга?',
      'faq.ma4': 'Индивидуальные сессии, практические упражнения для развития ассертивности и плотное сопровождение в вашем темпе.',
      'faq.mq5': 'На каком языке проводятся встречи?',
      'faq.ma5': 'Встречи проводятся исключительно на иврите.',

      'contact.eyebrow': 'Контакты',
      'contact.title': 'Будем на связи',
      'contact.lead': 'С вопросами, отзывами о руководствах или для получения новостей об открытии записи - пишите напрямую.',
      'contact.btn': 'Написать в WhatsApp',
      'contact.sub': 'Личный ответ вс-чт · Доступен в WhatsApp',
      'wa.talk_text': 'Здравствуйте, Асаф, я обращаюсь через кнопку на вашем сайте',

      // Footer
      'foot.tagline': 'От застоя - к действию',
      'foot.precert_desc': 'Практические инсайты и инструменты о выборе, преодолении перемен и личной стойкости. В преддверии открытия клиники.',
      'foot.cert_desc': 'Индивидуальный коучинг для ясности в жизни и бизнесе.',
      'foot.disclaimer': 'Коучинг не является психологическим, психиатрическим или медицинским лечением и не заменяет профессиональную консультацию.',
      'foot.suitability_note': 'Услуги, предлагаемые на сайте, не предназначены для тех, кто ищет внешних волшебных решений, призванных заменить самостоятельную работу за пределами клиники.',
      'foot.rights': 'Все права защищены.',
      'foot.privacy': 'Политика конфиденциальности',
      'foot.a11y': 'Декларация о доступности',
      'foot.suitability': 'Кому услуги не подходят',
      'nav.suitability': 'Кому услуги не подходят',
      'foot.whatsapp': 'WhatsApp: 054-4601984'
    },

    ar: {
      'brand.name': 'أساف موران',
      'brand.tagline': 'من الجمود - إلى الفعل',
      'skip': 'تخطي إلى المحتوى الرئيسي',
      'nav.home': 'الرئيسية',
      'nav.about': 'عني',
      'nav.how': 'كيف يعمل ذلك',
      'nav.guides': 'الأدلة',
      'nav.packages': 'الباقات',
      'nav.faq': 'الأسئلة الشائعة',
      'nav.contact': 'تواصل معي',
      'nav.talk': 'دعنا نتحدث',
      'nav.fit_call': 'مكالمة ملاءمة',
      'nav.services': 'خدمات التوجيه لثقة قوية بالنفس',
      'nav.videos': 'مكتبة الفيديو',
      'hero.trust_mentor': 'مرشد لثقة قوية بالنفس',

      'hero.badge': 'في مسار تأهيلي كمدرب شخصي ومشاركة رحلتي',
      'hero.title': 'الخروج من الضباب. <span class="hl">القرار.</span> والعمل.',
      'hero.sub': 'جلسات فردية لمواجهة النقاط العالقة.<br>بدون وصفات سحرية أو حلول سريعة - مسار صادق ومباشر يسمح للأمور بالوضوح وفق وتيرتها الصحيحة.',
      'hero.quote': 'أغلب الناس ليسوا عالقين لنقص في المعرفة، بل لنقص في الوضوح.',
      'hero.cta_wa': 'دعنا نتحدث',
      'hero.cta_guides': 'قراءة الأدلة والمضامين',
      'hero.trust1': 'دراسة التدريب الشخصي بنهج Co-Active',
      'hero.trust2': 'أدوات عملية بعيداً عن الشعارات',
      'hero.trust3': 'تجربة حياة حقيقية في إعادة البناء',
      'hero.trust4': 'لقاءات في العيادة في مركز البلاد أو عبر Zoom',

      'pain.eyebrow': 'هل يبدو شيء من هذا مألوفاً لك؟',
      'pain.title': 'عندما يزدحم العقل، تتعطل حتى أبسط القرارات',
      'pain.p1': 'ضغط ذهني وتشويش - صعوبة في التمييز بين الجوهري والثانوي',
      'pain.p2': 'صعوبة في الحسم - ترددات مستمرة تبقيك في نفس المكان',
      'pain.p3': 'جهد كبير دون تقدم ملموس على أرض الواقع',
      'pain.p4': 'الرؤية واضحة لما لا يعمل - ولكن غير واضحة للخطوة التالية',
      'pain.p5': 'فجوة بين الرغبة والواقع - تحديد ما يقع تحت سيطرتك وبناء خطوات عملية',
      'pain.p6': 'تفسيرات داخلية معطلة - استعادة زمام الأمور وصنع عادات داعمة',
      'pain.note': 'هذه هي بالضبط الأماكن التي يُعاد فيها بناء حرية الاختيار',

      'how.eyebrow': 'المسار',
      'how.title': 'كيف يعمل ذلك',
      'how.lead': 'مسار منهجي خطوة بخطوة، بوتيرتك الخاصة:',
      'how.step1_t': '1. مكالمة تعارف وتنسيق التوقعات',
      'how.step1_p': 'فهم الصورة الحالية، والتأكد من التوافق وتحديد أهداف العمل.',
      'how.step2_t': '2. تشخيص الأنماط المعطلة',
      'how.step2_p': 'فحص الأفكار والضوضاء الذهنية، والفصل بين ما هو بيدك وما هو خارج عن إرادتك.',
      'how.step3_t': '3. اختيار الاتجاه والمسار',
      'how.step3_p': 'انطلاقاً من الوضوح الداخلي وحرية الاختيار، إنهاء حلقات التردد واتخاذ قرارات متناسقة.',
      'how.step4_t': '4. الانطلاق إلى العمل والمواظبة',
      'how.step4_p': 'ترجمة القرارات إلى خطوات يومية بسيطة وتثبيت عادات جديدة.',

      // Mentoring Track
      'how.m_eyebrow': 'مسار التوجيه',
      'how.m_title': 'كيف يعمل ذلك: توجيه لبناء الثقة بالنفس',
      'how.m_lead': 'عملية عملية ومنهجية لبناء ركائز داخلية، وحضور راسخ، وانطلاق شجاع نحو العمل:',
      'how.m_step1_t': '1. تحديد مصادر الشك والنقد الذاتي',
      'how.m_step1_p': 'رصد اللحظات التي تتصدع فيها الثقة، وتفكيك الأصوات المحبطة والتفسيرات المعطلة.',
      'how.m_step2_t': '2. بناء ركائز داخلية ومرونة شخصية',
      'how.m_step2_p': 'تعزيز الحضور الشخصي، وتطوير التقبل الذاتي، وفصل القيمة الذاتية عن ضوضاء البيئة المحيطة.',
      'how.m_step3_t': '3. ممارسة الحضور الحازم ورسم الحدود',
      'how.m_step3_p': 'العمل على لغة الجسد ونبرة الصوت والحديث المباشر الواثق في مفترقات القرارات والعلاقات.',
      'how.m_step4_t': '4. اتخاذ خطوات شجاعة في واقع الحياة',
      'how.m_step4_p': 'الانطلاق نحو ميادين عمل جديدة من منطلق الهدوء الداخلي، ومواجهة الانتقاد، وتثبيت ثقة مستدامة.',

      'services.title': 'بماذا أنتم مهتمون؟',
      'services.sub': 'اختر المجال الذي ترغب في تطويره، وسنقوم بمواءمة المسار والإجابات لأجلك:',
      'track.coaching': 'تدريب شخصي يركز عليك وعلى حياتك',
      'track.coaching_desc': 'تبديد الضبابية، واتخاذ قرارات دقيقة، والانطلاق نحو عمل تطبيقي بأسلوبك ووتيرتك.',
      'track.mentoring': 'توجيه (مِنتورينغ) لبناء ثقة راسخة بالنفس',
      'track.mentoring_desc': 'بناء المرونة الشخصية، والحضور الداخلي الراسخ، والوقوف بثبات أمام التحديات والشكوك.',
      'mentor.sticker': 'موجّه معتمد لبناء الثقة بالنفس',

      'guides.eyebrow': 'أدلة للعمل الذاتي',
      'guides.title': 'أدوات للوضوح وترتيب الأفكار',
      'guides.lead': 'أوراق عمل وتمارين موجزة لتصفية الضوضاء والتأمل بهدوء:',
      'guides.c1_tag': 'دليل + ورقة عمل',
      'guides.c1_title': 'الخروج من الشك: دليل اتخاذ القرارات',
      'guides.c1_desc': 'رسم الخيارات، وتصفية الضجيج المحيط، واتخاذ القرارات بحرية ووضوح. يشمل ورقة عمل تفاعلية.',
      'guides.c1_btn': 'فتح الدليل',
      'guides.c2_tag': 'تمرين كتابة + مؤقت',
      'guides.c2_title': 'التفريغ اليومي (Brain Dump): تنظيم الذهن',
      'guides.c2_desc': 'تمرين من 10 دقائق لتفريغ الحمل المعرفي من الرأس مباشرة إلى الورق. يشمل مؤقتاً مدمجاً.',
      'guides.c2_btn': 'فتح الدليل',
      'guides.c3_tag': 'أداة تفاعلية لإدارة المهام',
      'guides.c3_title': 'مصفوفة أيزنهاور: ترتيب الأولويات',
      'guides.c3_desc': 'تصنيف المهام حسب الإلحاح والأهمية للتوقف عن إطفاء الحرائق والتركيز على ما يطورك حقاً.',
      'guides.c3_btn': 'فتح الأداة',

      'back.home': 'العودة للموقع',
      'back.guides': 'العودة للأدلة',
      'guides.help_prompt': 'هل تشعر أنك بحاجة لمساعدة في ملء الأداة؟',
      'guides.help_btn': 'دعنا نتحدث',
      'print.btn': 'طباعة / PDF',

      'bd.tag': 'بروتوكول النظافة الذهنية',
      'bd.title': 'تمرين التفريغ اليومي <span>(Brain Dump)</span>',
      'bd.lead': 'تفريغ ميكانيكي مدته 10 دقائق للأفكار المتراكمة مباشرة على الورق بدون تنقيح أو قراءة لاحقة، مع إتلاف الورقة فوراً.',
      'bd.notice_strong': 'قاعدة ذهبية: يُكتب التفريغ بخط اليد فقط على ورق حقيقي.',
      'bd.notice_body': 'بدون شاشات أو تطبيقات. الارتباط الحقيقي بين اليد والقلم والورق ورميه في السلة هو جوهر التمرين.',

      'dg.tag': '',
      'dg.title': 'من التردد - إلى تولي القيادة. <span>دليل عملي لاستعادة السيطرة</span>',
      'dg.lead': 'ثلاث خطوات عملية وممنهجة لبناء اليقين الداخلي والانتقال من التجنب إلى الحضور الفعّال في مفترقات الحياة.',

      'em.tag': 'أداة تفاعلية &middot; إدارة الانتباه والوقت',
      'em.title': 'مصفوفة أيزنهاور: <span>ترتيب الأولويات وصفاء الذهن</span>',
      'em.lead': 'طريقة بسيطة للفصل بين ما يستحق المعالجة حقاً وما يسبب توتراً زائداً. صنّف المهام حسب الأهمية والإلحاح.',

      'lang.note': 'يرجى الملاحظة: تُعقد الجلسات باللغة العبرية فقط.',

      'about.title': 'من مرض نادر في الدماغ - إلى إعادة اكتشاف حرية الاختيار',
      'about.lead': 'في 9 يوليو 2018 كنت محامياً شاباً في طريقي لجلسة محكمة روتينية. بعد ساعات قليلة، تغيرت حياتي تماماً.',
      'about.p1': 'في سن 33 ودون سابق إنذار، أصبت بعشرات الجلطات الدماغية الخفيفة في يوم واحد. التشخيص: متلازمة سوساك (Susac syndrome) - مرض مناعي نادر يهاجم الأوعية الدموية في الدماغ. من محامٍ يدير الملفات، وجدت نفسي في العناية المركزة أتعلم المشي من جديد.',
      'about.h2': 'إعادة التأهيل: الهدية التي تطلبت الجهد والعرق',
      'about.p2': 'أوضح لي الأطباء نقطة هامة: هذا المرض عنيف ولكنه محدد زمنياً (بين سنتين إلى 4 سنوات) ثم يختفي ولا يعود. هذه المعرفة أصبحت بوصلتي.',
      'about.p3': 'الدماغ يتمتع بمرونة عصبية مدهشة. بدلاً من الاستسلام، تدربت يومياً على القراءة السريعة والمشي والتمارين لتنشيط القدرات الإدراكية.',
      'about.p4': 'كانت مرحلة التعافي فرصة لإعادة بناء ذاتي. تخلصت مما لا يهم، وبنيت شخصية أكثر نضجاً وهدوءاً وقوة.',
      'about.h3': 'من محامٍ يتعامل مع قضايا - إلى شريك داعم في مسارك',
      'about.p5': 'الرغبة في مساعدة الناس كانت دافعي لدراسة القانون، لكن هذه الأزمة غيرت أولوياتي تماماً. فضلت التواصل الإنساني المباشر على الأوراق القضائية.',
      'about.p6': 'قرار بناء الذات لا يشترط حدوث أزمة مفروضة. قد ينبع من ركود مهني، أو شعور بالضغط، أو ببساطة إدراك أن الاتجاه الحالي لم يعد يناسبك.',
      'about.p7': 'دوري في المرافقة ليس "إصلاح" أحد - بل تقديم رؤية واضحة وطرح الأسئلة التي تزيل الضوضاء من رأسك للمضي قدماً.',
      'about.notice_title': 'تمهيداً لافتتاح العيادة',
      'about.notice_p1': 'أنا حالياً في مرحلة التدريب العملي، وسيتم فتح جدول المواعيد لاحقاً.',
      'about.notice_p2': 'إذا لامسك هذا النهج وأردت أن أطلعك شخصياً فور فتح باب المواعيد - يمكنك ببساطة إرسال رسالة قصيرة.',
      'about.cta': 'رسالة مباشرة عبر واتساب',
      'about.cert_title': 'العيادة تعمل وتستقبل المتدربين.',
      'about.cert_desc': 'جلسات فردية في العيادة في مركز البلاد أو عبر Zoom.',
      'about.cert_cta': 'لتنسيق مكالمة ملاءمة أولى مجانية',
      'about.credentials_btn': 'الشهادات والاعتمادات',

      'faq.eyebrow': 'قبل أن نبدأ',
      'faq.title': 'أسئلة شائعة',
      'faq.q1': 'ما هو نهج التدريب التشاركي (Co-Active)؟',
      'faq.a1': 'نهج عالمي رائد يرى في الإنسان كائناً مبدعاً وكاملاً بالفطرة. المدرب ليس موجهاً يملي التعليمات، بل شريك ملتزم يساعد في كشف النقاط غير المرئية وبناء مسارات للتقدم.',
      'faq.q2': 'متى تفتح العيادة رسمياً لاستقبال المتدربين؟',
      'faq.a2': 'ستفتح العيادة لاحقاً مع استكمال مسار التأهيل. حتى ذلك الحين، أكرس الوقت لمشاركة الأدلة والمحتويات هنا.',
      'faq.q3': 'كيف يمكن الاستفادة من المضامين من الآن؟',
      'faq.a3': 'يمكنك قراءة وتحميل الأدلة الرقمية مجاناً، والانضمام إلى رسائل التحديث عبر واتساب.',
      'faq.q4': 'هل تناسب هذه المفاهيم تحديات العمل والمهنة؟',
      'faq.a4': 'بكل تأكيد. كمحامٍ سابق ومستقل، المسائل المهنية والشخصية مترابطة دائماً. تنظيم الأفكار وخطة العمل العملية ضرورية لكل مدير وصاحب عمل.',
      'faq.q5': 'بأي لغة تُقدم الجلسات؟',
      'faq.a5': 'جميع الجلسات والتدريبات المستقبلية تُعقد باللغة العبرية فقط.',

      'faq.cq1': 'ما هو تدريب الوضوح؟',
      'faq.ca1': 'حوار مهدَف نفكك فيه معاً ما هو مشوش - حيرة، ضغط، أو شعور بالعجز - حتى تتضح الصورة ونصل لقرار قابل للتنفيذ.',
      'faq.cq2': 'ماذا يحدث في مكالمة الملاءمة؟',
      'faq.ca2': 'مكالمة قصيرة ومجانية دون أي التزام للتعرف وفحص مدى ملاءمة المسار لك.',
      'faq.cq3': 'أي باقة تناسبني؟',
      'faq.ca3': 'للتجربة الأولى - شهر واحد. لحسم قرار أو خطوة محددة - 3 أشهر. لتغيير عميق مع مرافقة شاملة - 6 أشهر.',
      'faq.cq4': 'ماذا يشمل التواصل عبر واتساب؟',
      'faq.ca4': 'إمكانية إرسال استفسار قصير أو تحديث خلال أيام العمل بين الجلسات للحفاظ على الاستمرارية.',
      'faq.cq5': 'كيف يتم الدفع؟',
      'faq.ca5': 'ليس عبر الموقع. بعد مكالمة الملاءمة، نحدد معاً طريقة الدفع المقسمة لأقساط شهرية مريحة.',
      'faq.cq6': 'هل يناسب هذا مشروعي التجاري؟',
      'faq.ca6': 'نعم، جزء كبير من المتدربين هم مستقلون وأصحاب مصالح تتقاطع تحدياتهم المهنية مع الشخصية.',
      'faq.cq7': 'بأي لغة تُعقد الجلسات؟',
      'faq.ca7': 'تُعقد الجلسات باللغة العبرية فقط. الموقع متاح بلغات متعددة للمعرفة، لكن التدريب باللغة العبرية.',

      // Mentoring FAQs
      'faq.mq1': 'ما هو الفرق بين التدريب الشخصي والتوجيه لبناء الثقة بالنفس؟',
      'faq.ma1': 'يركز التدريب على تبديد الضبابية واتخاذ القرارات، بينما يركز التوجيه للثقة بالنفس تحديداً على بناء الشعور بالقدرة وتجاوز المخاوف والشكوك بالاعتماد على تجربة واقعية في إعادة البناء.',
      'faq.mq2': 'هل الثقة بالنفس سمة فطرية أم مهارة يمكن اكتسابها؟',
      'faq.ma2': 'الثقة بالنفس عضلة ذهنية يمكن تدريبها وتقويتها. الدماغ عضو مرن للغاية؛ وكما يمكن بناء مسارات عصبية جديدة، يمكن تدريب التفكير على التحول من النقد المعطل إلى الثبات واليقين.',
      'faq.mq3': 'لمن يناسب التوجيه لبناء الثقة بالنفس؟',
      'faq.ma3': 'لكل من يشعر أن متلازمة المحتال أو التردد أو الخوف من الفشل يعيقه عن إظهار قدراته في العمل أو العلاقات أو مفترقات الحياة.',
      'faq.mq4': 'ماذا يشمل مسار التوجيه؟',
      'faq.ma4': 'جلسات فردية مركزة، وتدريبات ميدانية لتطوير الحزم، ومرافقة حثيثة لترسيخ التغيير السلوكي والفكري.',
      'faq.mq5': 'بأي لغة تُعقد الجلسات؟',
      'faq.ma5': 'تُعقد الجلسات باللغة العبرية فقط.',

      'contact.eyebrow': 'تواصل معي',
      'contact.title': 'يسعدني تواصلكم',
      'contact.lead': 'لأي سؤال، أو تعليق على الأدلة، أو للحصول على تحديث مع فتح باب استقبال المتدربين - يمكنكم مراسلتي مباشرة.',
      'contact.btn': 'إرسال رسالة مباشرة عبر واتساب',
      'contact.sub': 'رد شخصي من الأحد إلى الخميس · متاح عبر رسائل واتساب',
      'wa.talk_text': 'مرحباً أساف، تواصلت معك عبر زر "دعنا نتحدث" من موقعك',

      // Footer
      'foot.tagline': 'من الجمود - إلى الفعل',
      'foot.precert_desc': 'رؤى وأدوات عملية حول الاختيار، والتعامل مع التغيير، والمرونة الشخصية. تمهيداً لافتتاح العيادة.',
      'foot.cert_desc': 'تدريب شخصي لتحقيق الوضوح في الحياة والأعمال.',
      'foot.disclaimer': 'التدريب لا يشكل علاجاً نفسياً أو طبياً، ولا يُعد بديلاً عن الاستشارة المهنية المتخصصة.',
      'foot.suitability_note': 'الخدمات المقدمة في هذا الموقع ليست لمن يبحث عن حلول سحرية خارجية تهدف إلى استبدال العمل الذاتي حتى خارج ساعات العيادة.',
      'foot.rights': 'جميع الحقوق محفوظة.',
      'foot.privacy': 'سياسة الخصوصية',
      'foot.a11y': 'بيان إمكانية الوصول',
      'foot.suitability': 'لمن لا تناسبه الخدمات',
      'nav.suitability': 'لمن لا تناسبه الخدمات',
      'foot.whatsapp': 'واتساب: 054-4601984'
    },

    fr: {
      'brand.name': 'Asaf Moran',
      'brand.tagline': 'Du blocage - à l’action',
      'skip': 'Aller au contenu principal',
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.how': 'Comment ça marche',
      'nav.guides': 'Guides',
      'nav.packages': 'Formules',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.talk': 'Parlons-en',
      'nav.fit_call': 'Appel découverte',
      'nav.services': 'Services de mentorat en confiance en soi inébranlable',
      'nav.videos': 'Vidéothèque',
      'hero.trust_mentor': 'Mentor en confiance en soi inébranlable',

      'hero.badge': 'Programme de formation au coaching & partage de mon parcours',
      'hero.title': 'Sortir du flou. <span class="hl">Décider.</span> Agir.',
      'hero.sub': 'Séances individuelles pour dénouer les blocages.<br>Sans formules magiques ni raccourcis - un échange honnête et direct pour clarifier les enjeux à votre rythme.',
      'hero.quote': 'La plupart des gens ne sont pas bloqués par manque de savoir, mais par manque de clarté.',
      'hero.cta_wa': 'Parlons-en',
      'hero.cta_guides': 'Lire les guides & ressources',
      'hero.trust1': 'Formation au coaching selon l’approche Co-Active',
      'hero.trust2': 'Des outils concrets, sans slogans creux',
      'hero.trust3': 'Une expérience vécue de reconstruction personnelle',
      'hero.trust4': 'Rendez-vous au cabinet au centre d’Israël ou via Zoom',

      'pain.eyebrow': 'Une de ces situations vous parle ?',
      'pain.title': 'Quand l’esprit est saturé, même les choix simples se bloquent',
      'pain.p1': 'Surcharge mentale - difficile de séparer l’essentiel de l’accessoire',
      'pain.p2': 'Difficulté à trancher - hésitations sans fin qui immobilisent',
      'pain.p3': 'Plein gaz au point mort - beaucoup d’énergie dépensée sans avancée visible',
      'pain.p4': 'Ce qui ne fonctionne pas est clair - mais la suite ne l’est pas',
      'pain.p5': 'Écart entre souhaits et réalité - identifier sa zone de contrôle et agir',
      'pain.p6': 'Autocritique paralysante - reprendre la main et installer des habitudes saines',
      'pain.note': 'C’est précisément dans ces espaces que la liberté de choix se reconstruit',

      'how.eyebrow': 'La démarche',
      'how.title': 'Comment ça marche',
      'how.lead': 'Un parcours structuré étape par étape, à votre rythme :',
      'how.step1_t': '1. Échange préliminaire et attentes',
      'how.step1_p': 'Faire le point sur la situation actuelle, valider l’affinité et définir les objectifs.',
      'how.step2_t': '2. Identifier les freins récurrents',
      'how.step2_p': 'Observer les schémas de pensée et séparer ce qui dépend de vous de ce qui n’en dépend pas.',
      'how.step3_t': '3. Choisir une direction',
      'how.step3_p': 'Prendre des décisions alignées avec discernement et liberté de choix.',
      'how.step4_t': '4. Passer à l’action et ancrer les acquis',
      'how.step4_p': 'Traduire les choix en actions quotidiennes simples et pérenniser les nouvelles habitudes.',

      // Mentoring Track
      'how.m_eyebrow': 'Le processus de mentorat',
      'how.m_title': 'Comment ça marche : Mentorat pour la confiance en soi',
      'how.m_lead': 'Un parcours structuré et concret pour forger des ancrages solides et agir avec assurance :',
      'how.m_step1_t': '1. Identifier les sources de doute et d’autocritique',
      'how.m_step1_p': 'Repérer les moments d’hésitation et déconstruire les pensées limitantes.',
      'how.m_step2_t': '2. Forger des ancrages intérieurs et de la résilience',
      'how.m_step2_p': 'Renforcer la posture de présence, cultiver l’acceptation de soi et détacher sa valeur des bruits extérieurs.',
      'how.m_step3_t': '3. Pratiquer l’affirmation de soi et la pose de limites',
      'how.m_step3_p': 'Travail sur le langage corporel, la voix et une communication assurée dans les prises de décision et relations.',
      'how.m_step4_t': '4. Passer à l’action avec courage au quotidien',
      'how.m_step4_p': 'S’engager sereinement dans de nouveaux projets, faire face aux critiques et ancrer une confiance pérenne.',

      'services.title': 'Que recherchez-vous ?',
      'services.sub': 'Choisissez le domaine dans lequel vous souhaitez progresser, et nous adapterons le processus et les réponses pour vous :',
      'track.coaching': 'Coaching personnel centré sur vous et votre vie',
      'track.coaching_desc': 'Dissiper le brouillard, prendre des décisions précises et passer à l’action à votre propre rythme.',
      'track.mentoring': 'Mentorat pour une confiance en soi solide',
      'track.mentoring_desc': 'Développer la résilience personnelle, une présence intérieure inébranlable et faire face aux doutes.',
      'mentor.sticker': 'Mentor certifié en confiance en soi',

      'guides.eyebrow': 'Supports d’auto-coaching',
      'guides.title': 'Outils pour clarifier et organiser l’esprit',
      'guides.lead': 'Fiches pratiques et exercices concis pour prendre du recul en toute sérénité :',
      'guides.c1_tag': 'Guide + fiche d’exercice',
      'guides.c1_title': 'Face à l’incertitude : guide de prise de décision',
      'guides.c1_desc': 'Cartographier les options, éliminer les bruits parasites et décider avec clarté. Fiche interactive incluse.',
      'guides.c1_btn': 'Ouvrir le guide',
      'guides.c2_tag': 'Écriture libre + minuteur',
      'guides.c2_title': 'Vidage mental quotidien (Brain Dump)',
      'guides.c2_desc': 'Exercice simple de 10 minutes pour décharger la charge mentale sur le papier avec minuteur intégré.',
      'guides.c2_btn': 'Ouvrir le guide',
      'guides.c3_tag': 'Outil interactif de gestion des tâches',
      'guides.c3_title': 'Matrice d’Eisenhower : prioriser et s’organiser',
      'guides.c3_desc': 'Classer ses tâches par urgence et importance pour arrêter d’éteindre les feux et avancer concrètement.',
      'guides.c3_btn': 'Ouvrir l’outil',

      'back.home': 'Retour au site',
      'back.guides': 'Retour aux guides',
      'guides.help_prompt': 'Besoin d’aide pour remplir cet outil ?',
      'guides.help_btn': 'Parlons-en',
      'print.btn': 'Imprimer / PDF',

      'bd.tag': 'Protocole d’hygiène mentale',
      'bd.title': 'Vidage mental quotidien <span>(Brain Dump)</span>',
      'bd.lead': 'Décharge mécanique de 10 minutes de la surcharge cognitive directement sur le papier, sans relecture, vouée à être jetée immédiatement.',
      'bd.notice_strong': 'Règle absolue : s’écrit exclusivement à la main sur du papier réel.',
      'bd.notice_body': 'Pas d’écrans ni d’applications. Le lien physique entre la main, le stylo, les fibres du papier et la poubelle est au cœur du protocole.',

      'dg.tag': '',
      'dg.title': 'De l’hésitation - à la prise de commandement. <span>Guide pratique pour reprendre le contrôle</span>',
      'dg.lead': 'Trois étapes concrètes et structurées pour développer son calme intérieur et passer à l’action aux carrefours de vie.',

      'em.tag': 'Outil interactif &middot; Gestion du temps et de l’attention',
      'em.title': 'Matrice d’Eisenhower : <span>Prioriser et clarifier</span>',
      'em.lead': 'Distinguer ce qui requiert vraiment votre attention de ce qui est simplement source de stress.',

      'lang.note': 'Veuillez noter : Les séances ont lieu uniquement en hébreu.',

      'about.title': 'D’une maladie cérébrale rare - à la redécouverte du libre arbitre',
      'about.lead': 'Le 9 juillet 2018, jeune avocat, j’étais en route pour une audience ordinaire. Quelques heures plus tard, ma vie basculait.',
      'about.p1': 'À 33 ans, sans signe annonciateur, j’ai subi des dizaines d’AVC en une seule journée. Diagnostic : syndrome de Susac - maladie auto-immune rare où le système immunitaire attaque les micro-vaisseaux du cerveau. D’avocat plaidant, je me suis retrouvé en réanimation neuro, luttant pour réapprendre à marcher.',
      'about.h2': 'La rééducation : une chance à bâtir avec effort',
      'about.p2': 'Les médecins m’ont éclairé : maladie aiguë mais délimitée dans le temps (2 à 4 ans), qui passe et ne récidive pas. Cela est devenu ma boussole.',
      'about.p3': 'Le cerveau fait preuve d’une neuroplasticité remarquable. Au lieu de subir les perfusions, j’entraînais quotidiennement mes facultés cognitives par la lecture rapide et l’exercice.',
      'about.p4': 'Cette période m’a permis de me réinventer. J’ai délaissé le superflu, cessé de me soucier du regard d’autrui et forgé une version de moi-même plus sereine et résiliente.',
      'about.h3': 'D’avocat de dossiers - à votre partenaire de confiance',
      'about.p5': 'Mon désir d’aider m’avait orienté vers le droit, mais cette épreuve a réaligné mes priorités. J’ai choisi la rencontre humaine directe plutôt que les litiges sur papier.',
      'about.p6': 'La décision de se reconstruire ne découle pas forcément d’une épreuve subie. Elle peut naître d’un plateau de carrière ou du constat que la voie actuelle ne convient plus.',
      'about.p7': 'Mon rôle n’est pas de corriger quiconque, mais d’apporter un regard lucide, poser les questions qui dissipent le brouillard et construire des étapes concrètes à votre rythme.',
      'about.notice_title': 'En vue de l’ouverture du cabinet',
      'about.notice_p1': 'Je finalise actuellement mon parcours de formation. Les prises de rendez-vous s’ouvriront prochainement.',
      'about.notice_p2': 'Si cette démarche vous parle et que vous souhaitez être informé de l’ouverture du planning, écrivez-moi un court message.',
      'about.cta': 'Message direct sur WhatsApp',
      'about.cert_title': 'Le cabinet est ouvert et reçoit des clients.',
      'about.cert_desc': 'Séances individuelles au cabinet au centre d’Israël ou en visioconférence via Zoom.',
      'about.cert_cta': 'Planifier un premier appel découverte sans frais',
      'about.credentials_btn': 'Certificats et Diplômes',

      'faq.eyebrow': 'Avant de commencer',
      'faq.title': 'Questions fréquentes',
      'faq.q1': 'Qu’est-ce que l’approche de coaching Co-Active ?',
      'faq.a1': 'Une méthodologie internationale renommée considérant chaque personne comme créative, pleine de ressources et entière. Le coach n’est pas un donneur de leçons mais un partenaire dédié.',
      'faq.q2': 'Quand le cabinet ouvrira-t-il officiellement ?',
      'faq.a2': 'Les rendez-vous seront disponibles au terme du cycle de formation. En attendant, je partage mes outils et réflexions ici.',
      'faq.q3': 'Comment profiter des contenus dès maintenant ?',
      'faq.a3': 'Vous pouvez télécharger gratuitement les guides numériques et vous inscrire à mes partages sur WhatsApp.',
      'faq.q4': 'Ces concepts sont-ils adaptés aux enjeux professionnels ?',
      'faq.a4': 'Absolument. En tant qu’ancien avocat et indépendant, je sais combien choix personnels et professionnels s’entrecroisent.',
      'faq.q5': 'En quelle langue les séances ont-elles lieu ?',
      'faq.a5': 'Toutes les séances se déroulent exclusivement en hébreu.',

      'faq.cq1': 'Qu’est-ce que le coaching pour la clarté ?',
      'faq.ca1': 'Un échange ciblé pour lever les doutes et blocages, aboutissant à une vision nette et des actions réalisables.',
      'faq.cq2': 'Que se passe-t-il lors de l’appel découverte ?',
      'faq.ca2': 'Un entretien bref et sans engagement pour faire connaissance et évaluer l’adéquation de l’accompagnement.',
      'faq.cq3': 'Quelle formule me convient le mieux ?',
      'faq.ca3': 'Pour une première démarche - un mois. Pour trancher un dilemme et agir - trois mois. Pour un changement profond accompagné - six mois.',
      'faq.cq4': 'Que comprend le suivi sur WhatsApp ?',
      'faq.ca4': 'Entre les séances, vous pouvez m’écrire sur WhatsApp en semaine pour une question courte ou un point d’étape, maintenant ainsi la dynamique.',
      'faq.cq5': 'Comment s’effectue le paiement ?',
      'faq.ca5': 'Pas directement sur le site. Après l’échange initial et d’un commun accord, nous organisons le règlement, échelonnable par mensualités.',
      'faq.cq6': 'Est-ce adapté à mon entreprise ?',
      'faq.ca6': 'Oui. Nombre de clients sont des indépendants et chefs d’entreprise dont les enjeux personnels et professionnels s’entremêlent.',
      'faq.cq7': 'En quelle langue se déroulent les séances ?',
      'faq.ca7': 'Les séances se déroulent exclusivement en hébreu. Le site est traduit pour votre compréhension, mais l’accompagnement a lieu en hébreu.',

      // Mentoring FAQs
      'faq.mq1': 'Quelle est la différence entre le coaching et le mentorat en confiance en soi ?',
      'faq.ma1': 'Le coaching apporte de la clarté pour trancher des choix. Le mentorat en confiance en soi s’attache spécifiquement à surmonter les doutes et le syndrome de l’imposteur en s’appuyant sur une expérience vécue de reconstruction.',
      'faq.mq2': 'La confiance en soi est-elle innée ou peut-elle s’apprendre ?',
      'faq.ma2': 'La confiance en soi est un muscle mental qui se développe. Tout comme le cerveau peut créer de nouvelles voies neuronales, l’esprit peut apprendre à remplacer l’autocritique par une stabilité solide.',
      'faq.mq3': 'À qui s’adresse le mentorat en confiance en soi ?',
      'faq.ma3': 'À toute personne qui sent que l’hésitation, la peur de l’échec ou le jugement interne freinent son épanouissement professionnel ou personnel.',
      'faq.mq4': 'Que comprend le parcours de mentorat ?',
      'faq.ma4': 'Des séances individuelles ciblées, des exercices pratiques d’affirmation de soi et un accompagnement attentif à votre rythme.',
      'faq.mq5': 'En quelle langue se déroulent les séances ?',
      'faq.ma5': 'Les séances se déroulent exclusivement en hébreu.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Restons en contact',
      'contact.lead': 'Pour toute question ou pour être tenu informé lors de l’ouverture du cabinet - écrivez-moi directement.',
      'contact.btn': 'Message direct sur WhatsApp',
      'contact.sub': 'Réponse personnelle dim-jeu · Disponible sur WhatsApp',
      'wa.talk_text': 'Bonjour Asaf, je vous contacte via le bouton « Parlons-en » de votre site',

      // Footer
      'foot.tagline': 'Du blocage - à l’action',
      'foot.precert_desc': 'Perspectives et outils pratiques sur le choix, la résilience et la gestion du changement. En vue de l’ouverture du cabinet.',
      'foot.cert_desc': 'Coaching personnel pour la clarté dans la vie et les affaires.',
      'foot.disclaimer': 'Le coaching ne constitue pas un traitement psychologique, psychiatrique ou médical et ne remplace pas une consultation professionnelle.',
      'foot.suitability_note': 'Les services proposés sur ce site ne s\'adressent pas aux personnes à la recherche de solutions magiques extérieures destinées à remplacer le travail sur soi au-delà des heures en cabinet.',
      'foot.rights': 'Tous droits réservés.',
      'foot.privacy': 'Politique de confidentialité',
      'foot.a11y': 'Déclaration d’accessibilité',
      'foot.suitability': 'À qui les services ne conviennent pas',
      'nav.suitability': 'À qui les services ne conviennent pas',
      'foot.whatsapp': 'WhatsApp : 054-4601984'
    }
  };

  /**
   * Determine active language:
   * 1. Query parameter ?lang=
   * 2. First-entry check: if fresh tab session & no other open tabs -> strictly HEBREW ('he')
   * 3. sessionStorage (tab-scoped persistence: lasts until tab is closed)
   * 4. localStorage (synchronized with active tabs)
   * 5. default 'he'
   */
  function getSavedLang() {
    try {
      sessionStorage.setItem(STORAGE_LANG_KEY, 'he');
      localStorage.setItem(STORAGE_LANG_KEY, 'he');
    } catch (e) {}
    return 'he';
  }

  /**
   * Set and apply active language (locked to Hebrew across the site).
   */
  function setLanguage(lang, reloadOnChange) {
    lang = 'he';

    try {
      sessionStorage.setItem(STORAGE_LANG_KEY, lang);
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}

    // Expose global variables in Hebrew and English aliases as requested
    window['שפת תצוגה'] = lang;
    window['שפת_תצוגה'] = lang;
    window.displayLanguage = lang;

    // Direction and language attribute
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';

    updateDisclaimer('he');
    updateSwitcherUI('he');
    applyTranslations('he');

    if (typeof window.setA11yToolbarLanguage === 'function') {
      window.setA11yToolbarLanguage('he');
    }
  }

  function updateDisclaimer(lang) {
    var existing = document.getElementById('session-disclaimer');
    if (lang === 'he') {
      if (existing) existing.remove();
      return;
    }

    var text = DISCLAIMERS[lang] || DISCLAIMERS.en;

    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'session-disclaimer';
      existing.className = 'session-lang-disclaimer';
      document.body.insertBefore(existing, document.body.firstChild);
    }

    existing.innerHTML = [
      '<svg class="disclaimer-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
      '<span><strong>' + text + '</strong></span>',
      '<button type="button" class="session-lang-disclaimer-close" aria-label="Close" onclick="this.parentElement.remove()">×</button>'
    ].join(' ');
  }

  function updateSwitcherUI(lang) {
    var curSpans = document.querySelectorAll('[data-lang-current]');
    curSpans.forEach(function (el) {
      el.textContent = LANG_NAMES[lang] || 'עברית';
    });

    var optBtns = document.querySelectorAll('[data-lang-opt]');
    optBtns.forEach(function (btn) {
      var optLang = btn.getAttribute('data-lang-opt');
      if (optLang === lang) {
        btn.setAttribute('aria-selected', 'true');
        btn.style.fontWeight = '800';
      } else {
        btn.removeAttribute('aria-selected');
        btn.style.fontWeight = 'normal';
      }
    });

    // Update language dropdown note to matching language
    var dict = DICTIONARY[lang] || DICTIONARY.he;
    var noteText = (dict && dict['lang.note']) || DISCLAIMERS[lang] || DISCLAIMERS.he;
    var notes = document.querySelectorAll('.lang__note');
    notes.forEach(function (n) {
      n.textContent = noteText;
    });

    // Close any open menus
    var menus = document.querySelectorAll('[data-lang-menu]');
    menus.forEach(function (m) {
      m.setAttribute('data-open', 'false');
    });
    var toggles = document.querySelectorAll('[data-lang-toggle]');
    toggles.forEach(function (t) {
      t.setAttribute('aria-expanded', 'false');
    });
  }

  function trans(sel, val) {
    if (!val) return;
    var nodes = document.querySelectorAll(sel);
    nodes.forEach(function (node) {
      node.innerHTML = val;
    });
  }

  function applyTranslations(lang) {
    // Do not overwrite authored Hebrew HTML copy; only populate legal.js keys when present.
    if (lang === 'he') {
      if (window.ASAF_LEGAL_I18N && window.ASAF_LEGAL_I18N.he) {
        var legalHe = window.ASAF_LEGAL_I18N.he;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
          var key = el.getAttribute('data-i18n');
          if (key && legalHe[key]) {
            el.innerHTML = legalHe[key];
          }
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
          var key = el.getAttribute('data-i18n-html');
          if (key && legalHe[key]) {
            el.innerHTML = legalHe[key];
          }
        });
      }
      var isMentorHe = (typeof window.IS_MENTOR_ALSO !== 'undefined') ? window.IS_MENTOR_ALSO : false;
      var stickerHe = document.getElementById('mentor-sticker');
      if (stickerHe) {
        stickerHe.style.display = isMentorHe ? 'flex' : 'none';
      }
      var mentorBtnsHe = document.querySelectorAll('.mentor-only');
      mentorBtnsHe.forEach(function (btn) {
        btn.style.display = isMentorHe ? (btn.tagName === 'LI' ? 'list-item' : 'inline-flex') : 'none';
      });
      var mentorTogglesHe = document.querySelectorAll('.service-track-toggle');
      mentorTogglesHe.forEach(function (el) {
        el.style.display = isMentorHe ? 'flex' : 'none';
      });
      var socialsHe = document.getElementById('contact-socials');
      if (socialsHe) {
        socialsHe.style.display = 'flex';
        var fbHe = document.getElementById('social-link-facebook');
        if (fbHe && window.SOCIAL_LINKS && window.SOCIAL_LINKS.facebook && window.SOCIAL_LINKS.facebook !== '#') {
          fbHe.setAttribute('href', window.SOCIAL_LINKS.facebook);
        }
        var igHe = document.getElementById('social-link-instagram');
        if (igHe) {
          var hasIgHe = window.SOCIAL_LINKS && window.SOCIAL_LINKS.instagram && window.SOCIAL_LINKS.instagram !== '#';
          if (hasIgHe) igHe.setAttribute('href', window.SOCIAL_LINKS.instagram);
          igHe.style.display = hasIgHe ? 'inline-flex' : 'none';
        }
      }
      return;
    }

    // Merge legal dictionary if available
    if (window.ASAF_LEGAL_I18N) {
      for (var l in window.ASAF_LEGAL_I18N) {
        if (DICTIONARY[l] && window.ASAF_LEGAL_I18N[l]) {
          for (var k in window.ASAF_LEGAL_I18N[l]) {
            DICTIONARY[l][k] = window.ASAF_LEGAL_I18N[l][k];
          }
        }
      }
    }

    var dict = DICTIONARY[lang] || DICTIONARY.he;
    var isRTL = (lang === 'he' || lang === 'ar');

    // 1. Elements with data-i18n
    var els = document.querySelectorAll('[data-i18n]');
    els.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // 2. Elements with data-i18n-html
    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    htmlEls.forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // 3. Elements with data-i18n-attr="attrName:key"
    var attrEls = document.querySelectorAll('[data-i18n-attr]');
    attrEls.forEach(function (el) {
      var spec = el.getAttribute('data-i18n-attr');
      if (spec) {
        var parts = spec.split(':');
        var attr = parts[0];
        var key = parts[1];
        if (attr && key && dict[key]) {
          el.setAttribute(attr, dict[key]);
        }
      }
    });

    // 4. Personal Brand Name across the site
    var brandName = dict['brand.name'] || 'אסף מורן';
    document.querySelectorAll('.brand__name, [data-brand-name]').forEach(function (el) {
      el.textContent = brandName;
    });

    // 5. Quote on main photo in Hero
    if (dict['hero.quote']) {
      trans('.hero__quote span', dict['hero.quote']);
      trans('[data-i18n="hero.quote"]', dict['hero.quote']);
    }

    // 6. Pre-filled WhatsApp button text updates for "בואו נדבר"
    var talkWaText = dict['wa.talk_text'] || 'היי אסף, הגעתי מכפתור "בואו נדבר" מהאתר שלך';
    var talkWaUrl = 'https://wa.me/972544601984?text=' + encodeURIComponent(talkWaText);
    var talkBtns = document.querySelectorAll('[data-wa-btn="talk"]');
    talkBtns.forEach(function (btn) {
      btn.setAttribute('href', talkWaUrl);
      var span = btn.querySelector('span');
      if (span && dict['nav.talk']) {
        span.textContent = dict['nav.talk'];
      }
    });

    // 7. Index page Hero & Sections
    trans('#hero .hero__badge.precert-only span:last-child', dict['hero.badge']);
    trans('#hero h1', dict['hero.title']);
    trans('#hero .hero__sub.precert-only', dict['hero.sub']);

    // Trust points (handled via [data-i18n] attributes on .hero__trust.precert-only)

    // Pain Section
    trans('#pain .eyebrow', dict['pain.eyebrow']);
    trans('#pain h2', dict['pain.title']);
    var painItems = document.querySelectorAll('#pain .pain span');
    if (painItems.length >= 6) {
      for (var i = 1; i <= 6; i++) {
        var k = 'pain.p' + i;
        if (dict[k]) painItems[i - 1].textContent = dict[k];
      }
    }
    trans('#pain .pain-note.precert-only', dict['pain.note']);

    // How Section
    trans('#how .eyebrow', dict['how.eyebrow']);
    trans('#how h2', dict['how.title']);
    trans('#how .lead', dict['how.lead']);
    trans('#how .step:nth-child(1) h3', dict['how.step1_t']);
    trans('#how .step:nth-child(1) p', dict['how.step1_p']);
    trans('#how .step:nth-child(2) h3', dict['how.step2_t']);
    trans('#how .step:nth-child(2) p', dict['how.step2_p']);
    trans('#how .step:nth-child(3) h3', dict['how.step3_t']);
    trans('#how .step:nth-child(3) p', dict['how.step3_p']);
    trans('#how .step:nth-child(4) h3', dict['how.step4_t']);
    trans('#how .step:nth-child(4) p', dict['how.step4_p']);

    // Guides Section in index.html
    trans('#guide .precert-only .eyebrow', dict['guides.eyebrow']);
    trans('#guide .precert-only h2', dict['guides.title']);
    trans('#guide .precert-only .lead', dict['guides.lead']);
    var guideCards = document.querySelectorAll('#guide .guide-card');
    if (guideCards.length >= 3) {
      var c1Badge = guideCards[0].querySelector('.guide-card__badge');
      var c1Title = guideCards[0].querySelector('.guide-card__title');
      var c1Desc = guideCards[0].querySelector('.guide-card__desc');
      var c1Btn = guideCards[0].querySelector('.btn');
      if (c1Badge && dict['guides.c1_tag']) c1Badge.textContent = dict['guides.c1_tag'];
      if (c1Title && dict['guides.c1_title']) c1Title.textContent = dict['guides.c1_title'];
      if (c1Desc && dict['guides.c1_desc']) c1Desc.textContent = dict['guides.c1_desc'];
      if (c1Btn && dict['guides.c1_btn']) c1Btn.textContent = dict['guides.c1_btn'];

      var c2Badge = guideCards[1].querySelector('.guide-card__badge');
      var c2Title = guideCards[1].querySelector('.guide-card__title');
      var c2Desc = guideCards[1].querySelector('.guide-card__desc');
      var c2Btn = guideCards[1].querySelector('.btn');
      if (c2Badge && dict['guides.c2_tag']) c2Badge.textContent = dict['guides.c2_tag'];
      if (c2Title && dict['guides.c2_title']) c2Title.textContent = dict['guides.c2_title'];
      if (c2Desc && dict['guides.c2_desc']) c2Desc.textContent = dict['guides.c2_desc'];
      if (c2Btn && dict['guides.c2_btn']) c2Btn.textContent = dict['guides.c2_btn'];

      // Route brain dump card to the localized file
      if (c2Btn) {
        var brainDumpTarget = (lang === 'he') ? 'brain-dump-guide.html' : ('brain-dump-' + lang + '.html');
        c2Btn.setAttribute('href', brainDumpTarget);
      }

      var c3Badge = guideCards[2].querySelector('.guide-card__badge');
      var c3Title = guideCards[2].querySelector('.guide-card__title');
      var c3Desc = guideCards[2].querySelector('.guide-card__desc');
      var c3Btn = guideCards[2].querySelector('.btn');
      if (c3Badge && dict['guides.c3_tag']) c3Badge.textContent = dict['guides.c3_tag'];
      if (c3Title && dict['guides.c3_title']) c3Title.textContent = dict['guides.c3_title'];
      if (c3Desc && dict['guides.c3_desc']) c3Desc.textContent = dict['guides.c3_desc'];
      if (c3Btn && dict['guides.c3_btn']) c3Btn.textContent = dict['guides.c3_btn'];
    }

    // Hero CTA button for guides
    trans('#hero a.btn--ghost', dict['hero.cta_guides']);

    // About Section
    trans('#about h2', dict['about.title']);
    trans('#about .about__lead', dict['about.lead']);
    trans('#about p[data-i18n="about.p1"]', dict['about.p1']);
    trans('#about h3[data-i18n="about.h2"]', dict['about.h2']);
    trans('#about p[data-i18n="about.p2"]', dict['about.p2']);
    trans('#about p[data-i18n="about.p3"]', dict['about.p3']);
    trans('#about p[data-i18n="about.p4"]', dict['about.p4']);
    trans('#about h3[data-i18n="about.h3"]', dict['about.h3']);
    trans('#about p[data-i18n="about.p5"]', dict['about.p5']);
    trans('#about p[data-i18n="about.p6"]', dict['about.p6']);
    trans('#about p[data-i18n="about.p7"]', dict['about.p7']);
    trans('#about [data-i18n="about.notice_title"]', dict['about.notice_title']);
    trans('#about [data-i18n="about.notice_p1"]', dict['about.notice_p1']);
    trans('#about [data-i18n="about.notice_p2"]', dict['about.notice_p2']);
    trans('#about [data-i18n="about.cta"]', dict['about.cta']);
    trans('#about [data-i18n="about.cert_title"]', dict['about.cert_title']);
    trans('#about [data-i18n="about.cert_desc"]', dict['about.cert_desc']);
    trans('#about [data-i18n="about.cert_cta"]', dict['about.cert_cta']);

    // FAQ Section text direction & alignment
    trans('#faq .eyebrow', dict['faq.eyebrow']);
    trans('#faq h2', dict['faq.title']);

    var faqSec = document.getElementById('faq');
    if (faqSec) {
      var faqNodes = faqSec.querySelectorAll('.faq, details, summary, .faq__a');
      faqNodes.forEach(function (node) {
        node.style.textAlign = isRTL ? 'right' : 'left';
        node.style.direction = isRTL ? 'rtl' : 'ltr';
      });
    }

    var precertFaqDetails = document.querySelectorAll('#faq .precert-only details');
    if (precertFaqDetails.length >= 5) {
      for (var f = 1; f <= 5; f++) {
        var qKey = 'faq.q' + f;
        var aKey = 'faq.a' + f;
        var sumSpan = precertFaqDetails[f - 1].querySelector('summary span');
        var ansP = precertFaqDetails[f - 1].querySelector('.faq__a');
        if (sumSpan && dict[qKey]) sumSpan.textContent = dict[qKey];
        if (ansP && dict[aKey]) ansP.textContent = dict[aKey];
      }
    }
    var certFaqDetails = document.querySelectorAll('#faq .certified-only details');
    if (certFaqDetails.length >= 7) {
      for (var cf = 1; cf <= 7; cf++) {
        var cqKey = 'faq.cq' + cf;
        var caKey = 'faq.ca' + cf;
        var cSumSpan = certFaqDetails[cf - 1].querySelector('summary span');
        var cAnsP = certFaqDetails[cf - 1].querySelector('.faq__a');
        if (cSumSpan && dict[cqKey]) cSumSpan.textContent = dict[cqKey];
        if (cAnsP && dict[caKey]) cAnsP.textContent = dict[caKey];
      }
    }

    var mentoringFaqDetails = document.querySelectorAll('#faq .mentoring-faq details');
    if (mentoringFaqDetails.length >= 5) {
      for (var mf = 1; mf <= 5; mf++) {
        var mqKey = 'faq.mq' + mf;
        var maKey = 'faq.ma' + mf;
        var mSumSpan = mentoringFaqDetails[mf - 1].querySelector('summary span');
        var mAnsP = mentoringFaqDetails[mf - 1].querySelector('.faq__a');
        if (mSumSpan && dict[mqKey]) mSumSpan.textContent = dict[mqKey];
        if (mAnsP && dict[maKey]) mAnsP.textContent = dict[maKey];
      }
    }

    // Normalization / Aliases for footer keys
    dict['foot.desc_precert'] = dict['foot.desc_precert'] || dict['foot.precert_desc'];
    dict['foot.desc_cert'] = dict['foot.desc_cert'] || dict['foot.cert_desc'];
    dict['foot.accessibility'] = dict['foot.accessibility'] || dict['foot.a11y'];

    // Contact
    trans('#contact .eyebrow', dict['contact.eyebrow']);
    trans('#contact .precert-only h2', dict['contact.title']);
    trans('#contact .precert-only .lead', dict['contact.lead']);
    trans('#contact .precert-only .btn span', dict['contact.btn']);
    trans('#contact .cta-sub', dict['contact.sub']);

    // Footer translations
    trans('.footer-brand h3', dict['brand.name']);
    trans('.footer-brand__tagline', dict['foot.tagline']);
    trans('.footer-brand .precert-only', dict['foot.precert_desc']);
    trans('.footer-brand .certified-only', dict['foot.cert_desc']);
    trans('.footer-brand [data-i18n="foot.disclaimer"]', dict['foot.disclaimer']);
    trans('.footer-brand [data-i18n="foot.suitability_note"]', dict['foot.suitability_note']);
    trans('[data-i18n="foot.suitability"]', dict['foot.suitability']);
    trans('[data-i18n="nav.suitability"]', dict['nav.suitability']);

    // Guide Pages common buttons
    trans('.back-link span', dict['back.home']);
    trans('.back-guides-link span', dict['back.guides']);
    trans('.guide-help-prompt', dict['guides.help_prompt']);
    trans('.guide-help-cta .btn span', dict['guides.help_btn']);

    // Print / PDF action buttons on all pages
    var printLabel = dict['print.btn'] || 'הדפסה / PDF';
    var printBtns = document.querySelectorAll('.action-btn[onclick*="print"], button[onclick*="print"]');
    printBtns.forEach(function (btn) {
      var span = btn.querySelector('span');
      if (span) {
        span.textContent = printLabel;
      } else {
        var svg = btn.querySelector('svg');
        if (svg) {
          btn.innerHTML = svg.outerHTML + ' <span>' + printLabel + '</span>';
        } else {
          btn.textContent = printLabel;
        }
      }
    });

    // Brain Dump Guide specific elements
    var physicalNotice = document.querySelector('.physical-notice .notice-text');
    if (physicalNotice && dict['bd.notice_strong'] && dict['bd.notice_body']) {
      physicalNotice.innerHTML = '<strong data-i18n="bd.notice_strong">' + dict['bd.notice_strong'] + '</strong> ' +
        '<span data-i18n="bd.notice_body">' + dict['bd.notice_body'] + '</span>';
    }

    // Guide headers
    var path = window.location.pathname;
    if (path.indexOf('brain-dump') !== -1 || document.title.indexOf('Brain Dump') !== -1 || document.title.indexOf('פריקה') !== -1) {
      trans('.header-sub-tag', dict['bd.tag']);
      trans('.guide-title', dict['bd.title']);
      trans('.lead-manifesto', dict['bd.lead']);
    } else if (path.indexOf('eisenhower') !== -1 || document.title.indexOf('אייזנהאוור') !== -1) {
      trans('.header-sub-tag', dict['em.tag']);
      trans('.guide-title', dict['em.title']);
      trans('.lead-manifesto', dict['em.lead']);
    }

    // Skip links
    trans('.skip-to-content', dict['skip']);
    trans('.skip-link', dict['skip']);

    // Handle IS_MENTOR_ALSO feature flag
    var isMentor = (typeof window.IS_MENTOR_ALSO !== 'undefined') ? window.IS_MENTOR_ALSO : false;
    var sticker = document.getElementById('mentor-sticker');
    if (sticker) {
      sticker.style.display = isMentor ? 'flex' : 'none';
    }
    var mentorOnlyBtns = document.querySelectorAll('.mentor-only');
    mentorOnlyBtns.forEach(function (btn) {
      btn.style.display = isMentor ? (btn.tagName === 'LI' ? 'list-item' : 'inline-flex') : 'none';
    });
    var mentorTrackToggles = document.querySelectorAll('.service-track-toggle');
    mentorTrackToggles.forEach(function (el) {
      el.style.display = isMentor ? 'flex' : 'none';
    });
    if (isMentor) {
      var heroWaBtn = document.getElementById('hero-wa-btn');
      if (heroWaBtn) {
        heroWaBtn.classList.remove('btn--wa');
        heroWaBtn.classList.add('btn--ghost');
      }
    }

    // Handle social media links
    var socialsBlock = document.getElementById('contact-socials');
    if (socialsBlock) {
      socialsBlock.style.display = 'flex';
      var fbLink = document.getElementById('social-link-facebook');
      if (fbLink && window.SOCIAL_LINKS && window.SOCIAL_LINKS.facebook && window.SOCIAL_LINKS.facebook !== '#') {
        fbLink.setAttribute('href', window.SOCIAL_LINKS.facebook);
      }
      var igLink = document.getElementById('social-link-instagram');
      if (igLink) {
        var hasIg = window.SOCIAL_LINKS && window.SOCIAL_LINKS.instagram && window.SOCIAL_LINKS.instagram !== '#';
        if (hasIg) igLink.setAttribute('href', window.SOCIAL_LINKS.instagram);
        igLink.style.display = hasIg ? 'inline-flex' : 'none';
      }
    }
  }

  function setupHeaderSwitchers() {
    // Language switching disabled; site runs exclusively in Hebrew.
  }

  window.getAsafLangSwitcherHTML = function () {
    return '';
  };

  window.setSiteLanguage = function () {
    setLanguage('he', false);
  };
  window.getSiteLanguage = getSavedLang;

  function init() {
    setupHeaderSwitchers();
    var cur = getSavedLang();
    setLanguage(cur, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
