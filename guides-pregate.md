---
name: guides-pregate
description: Standard specification and checklist for adding any new digital guide or interactive tool to asafmoran.co.il behind the mandatory lead-capture pre-gate, with test bypass support.
---

# כלל דף מקדים למדריכים וכלים (`Pre-Gate`)

כל מדריך דיגיטלי או כלי אינטראקטיבי באתר — קיים ועתידי — **חייב** לעבור דרך דף ההרשמה המקדים ([guide-gate.html](guide-gate.html)) לפני פתיחת הכלי עצמו.

## 1. חוקים מחייבים
1. **שדות חובה בדף המקדים:** `שם מלא`, `מייל`, `טלפון`. אסור לפתוח את הכלי אם אחד מהשדות חסר או לא תקין.
2. **עקיפת בדיקה (`"בדיקה"`):** הקלדת המילה `בדיקה` בכל אחד משלושת השדות (`שם מלא`, `מייל`, או `טלפון` — או בכולם) פותחת מיד את הכפתור ומעבירה ישירות לכלי **ללא אימות שאר השדות וללא שמירת פרטים**.
3. **הגנה כפולה (גם בלחיצה מהאתר וגם בכניסה ישירה לקישור):**
   - בלחיצה על כפתור מדריך מ־[index.html](index.html) (`#guide .guide-card a.btn`) או מ־[guides-collection.html](guides-collection.html) (`.guides-grid .guide-card a.card-btn`), הקובץ [guide-funnel.js](assets/js/guide-funnel.js) מיירט את הלחיצה ומעביר ל־`guide-gate.html?guide=<שם-הקובץ>`.
   - בפתיחה ישירה של קובץ מדריך (למשל מהדפדפן או מקישור שמור), הסקריפט [guide-guard.js](assets/js/guide-guard.js) ב־`<head>` בודק את `sessionStorage` (`am_unlocked_guides`) ואם המדריך טרם נפתח — מעביר מיידית ל־`guide-gate.html?guide=<שם-הקובץ>`.
4. **שפה:** האתר והמדריכים מוצגים בעברית בלבד (בהתאם לכללי [noga-voice.md](noga-voice.md)).

---

## 2. מדריכים וכלים קיימים המוגנים כיום
- **כלים ראשיים בדף הבית:**
  - `decision-guide.html` (`מפסיקים להתלבט`)
  - `brain-dump-guide.html` (`מדיטציה לראש`)
  - `eisenhower-matrix.html` (`לעשות סדר במשימות`)
- **מדריכי המשך באוסף המדריכים (`guides-collection.html`):**
  - `guide-illuminate-way.html`
  - `guide-unconditional-self-love.html`
  - `guide-inner-power.html`
  - `guide-releasing-anger.html`
  - `guide-living-with-power.html`
  - `guide-conquering-procrastination.html`
  - `guide-smart-communication.html`
  - `guide-custom-mentoring.html`
- **גרסאות ארכיון של פריקה יומית:** `brain-dump-en.html`, `brain-dump-ru.html`, `brain-dump-ar.html`, `brain-dump-fr.html`

---

## 3. צ'ק-ליסט חובה להוספת מדריך או כלי חדש בעתיד

1. **שם הקובץ:** שמור את הקובץ החדש בשורש האתר בשם שמתחיל ב־`guide-` (למשל `guide-my-new-tool.html`). כך [guide-funnel.js](assets/js/guide-funnel.js) מזהה ומתיר אותו אוטומטית.
2. **תגית הגנה ב־`<head>`:** הכנס לפני סגירת `</head>` של המדריך החדש:
   ```html
   <link rel="stylesheet" href="assets/css/guide-funnel.css">
   <script src="assets/js/guide-guard.js"></script>
   ```
3. **רישום הכותרת המאושרת:** הוסף את שם הקובץ ואת שם הכלי בעברית ל־`ALLOWED_GUIDES` בתוך [assets/js/guide-funnel.js](assets/js/guide-funnel.js) (וגם ל־`<select id="gate-guide-select">` ב־[guide-gate.html](guide-gate.html) אם מיועד להופיע בבחירה).
4. **סקריפט טופס בתחתית הגוף (`</body>`):**
   ```html
   <script src="assets/js/config.js"></script>
   <script src="assets/js/accessibility.js"></script>
   <script src="assets/js/guide-funnel.js"></script>
   ```
5. **אימות אחרי ההוספה:**
   - לפתוח טאב חדש / Incognito ולגשת ישירות לקובץ החדש ← מועבר מייד ל־`guide-gate.html?guide=...`
   - לנסות לשלוח טופס ריק ← מוצגת שגיאה על `שם מלא`, `מייל` ו`טלפון`
   - להזין `בדיקה` באחד השדות ← נכנסים מייד לכלי ללא השארת פרטים
   - למלא פרטים אמיתיים תקינים ← נכנסים לכלי והפרטים זמינים ל־Funnel
