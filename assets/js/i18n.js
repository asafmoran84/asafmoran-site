/**
 * asafmoran.co.il — Multilingual System (i18n) & Language Switcher
 * Supports: Hebrew (he), English (en), Russian (ru), Arabic (ar), French (fr).
 * Automatic RTL/LTR direction toggle & Mandatory non-Hebrew session disclaimer.
 */

(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'asaf_site_lang';

  // Session disclaimer texts in all 4 non-Hebrew languages
  var DISCLAIMERS = {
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

  // Translations dictionary for site keys
  var DICTIONARY = {
    en: {
      'skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.how': 'How It Works',
      'nav.guides': 'Guides',
      'nav.packages': 'Packages',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.my_story': 'My Story',
      'nav.fit_call': 'Intro Call',

      'hero.badge': 'Personal coaching training program & sharing my journey',
      'hero.title': 'Step out of the haze. Decide. And take action.',
      'hero.sub': 'One-on-one sessions for navigating points where you feel stuck.<br>No magic formulas, no shortcuts — an honest, eye-to-eye process allowing clarity to emerge at its own pace.',
      'hero.cta_wa': 'Click for WhatsApp updates and insights',
      'hero.trust1': 'Studying Co-Active personal coaching',
      'hero.trust2': 'Practical tools, no empty slogans',
      'hero.trust3': 'Real-world experience in rebuilding life',
      'hero.trust4': 'Meetings at clinic in central Israel or via Zoom',

      'pain.eyebrow': 'Does any of this sound familiar?',
      'pain.title': 'When the mind is overloaded, even simple choices freeze',
      'pain.p1': 'Mental overload — so many tasks and desires, hard to separate signal from noise',
      'pain.p2': 'Indecision — endless hesitations keeping you stuck in the same place',
      'pain.p3': 'Full gas in neutral — feeling active all day without seeing real progress',
      'pain.p4': 'Clear on what did not work — but unclear on where to head next',
      'pain.p5': 'Gap between desires and reality — understanding what is in your control and taking steps',
      'pain.p6': 'Inner critical narrative — taking control of life and creating supportive habits',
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

      'faq.eyebrow': 'Before Starting',
      'faq.title': 'Frequently Asked Questions',
      'contact.eyebrow': 'Get in Touch',
      'contact.title': 'Feel Free to Reach Out',
      'contact.lead': 'For questions, thoughts, guide feedback or updates when clinic appointment booking opens — feel free to write me directly.',
      'contact.btn': 'Direct WhatsApp Message',
      'contact.sub': 'Personal response Sun–Thu · Available via WhatsApp messages',

      'back.home': 'Back to Home Page',
      'print.btn': 'Print / Save PDF',

      'dg.tag': 'Decision Making & Practical Clarity Protocol',
      'dg.title': 'Navigating with Confidence: Practical Decision Guide',
      'dg.lead': 'A structured 3-step practical framework to build inner confidence, transition from avoidance to presence, and trigger effective action at life crossroads.',

      'bd.tag': 'Daily Mental Declutter & Focus Protocol',
      'bd.title': 'Daily Brain Dump: The Practical Guide',
      'bd.lead': '10 minutes of continuous pen-and-paper writing. No editing, no filter, no judgment.',

      'em.title': 'Eisenhower Matrix: Prioritizing & Mental Clarity',
      'em.lead': 'A straightforward method to separate genuine priorities from stressful distractions. Categorize tasks by urgency and importance to stop firefighting and focus on what propels you forward.'
    },

    ru: {
      'skip': 'Перейти к основному содержанию',
      'nav.home': 'Главная',
      'nav.about': 'Обо мне',
      'nav.how': 'Как это работает',
      'nav.guides': 'Руководства',
      'nav.packages': 'Пакеты',
      'nav.faq': 'Вопросы и ответы',
      'nav.contact': 'Контакты',
      'nav.my_story': 'Моя история',
      'nav.fit_call': 'Вводная беседа',

      'hero.badge': 'Программа подготовки коуча и история моего пути',
      'hero.title': 'Выйти из тумана. Решить. Действовать.',
      'hero.sub': 'Индивидуальные сессии для преодоления внутренних тупиков.<br>Без волшебных формул и коротких путей — честный и открытый диалог.',
      'hero.cta_wa': 'Получать материалы и обновления в WhatsApp',
      'hero.trust1': 'Обучение коучингу по методу Co-Active',
      'hero.trust2': 'Практические инструменты без пустых лозунгов',
      'hero.trust3': 'Личный жизненный опыт восстановления',
      'hero.trust4': 'Встречи в клинике в центре Израиля или в Zoom',

      'pain.eyebrow': 'Знакомо ли вам что-то из этого?',
      'pain.title': 'Когда голова перегружена, даже простые решения стопорятся',
      'pain.p1': 'Мыслительный хаос — из-за обилия задач трудно отличить главное от второстепенного',
      'pain.p2': 'Нерешительность — бесконечные сомнения оставляют вас на том же месте',
      'pain.p3': 'Газ в пол на нейтралке — постоянная суета без видимого прогресса',
      'pain.p4': 'Понятно, что не сработало, но неясно, куда двигаться дальше',
      'pain.p5': 'Разрыв между желаемым и действительным — понимание зоны контроля и выстраивание шагов',
      'pain.p6': 'Негативный внутренний критик — возвращение контроля и создание поддерживающих привычек',
      'pain.note': 'Именно здесь заново формируется и укрепляется свобода выбора',

      'how.eyebrow': 'Процесс',
      'how.title': 'Как это работает',
      'how.lead': 'Пошаговый структурированный процесс в удобном для вас темпе:',
      'how.step1_t': '1. Знакомство и согласование ожиданий',
      'how.step1_p': 'Понимаем текущую ситуацию, проверяем взаимный контакт и определяем фокус работы.',
      'how.step2_t': '2. Определение сдерживающих факторов',
      'how.step2_p': 'Анализируем шаблоны мышления и отделяем то, что в ваших руках, от внешних факторов.',
      'how.step3_t': '3. Выбор направления',
      'how.step3_p': 'Обретение ясности и принятие взвешенных решений, выходящих из замкнутого круга сомнений.',
      'how.step4_t': '4. Переход к действиям и постоянство',
      'how.step4_p': 'Перевод решений в простые ежедневные шаги и закрепление новых привычек.',

      'guides.eyebrow': 'Практические руководства',
      'guides.title': 'Инструменты для ясности и порядка в мыслях',
      'guides.lead': 'Рабочие листы и короткие упражнения для спокойного анализа. Доступны для чтения и скачивания:',
      'guides.c1_tag': 'Руководство + рабочий лист',
      'guides.c1_title': 'Выход из неопределенности: принятие решений',
      'guides.c1_desc': 'Анализ вариантов, устранение фонового шума и осознанный выбор.',
      'guides.c1_btn': 'Открыть руководство',
      'guides.c2_tag': 'Письменная практика + таймер',
      'guides.c2_title': 'Дневная выгрузка мыслей (Brain Dump)',
      'guides.c2_desc': 'Простое 10-минутное упражнение для снятия напряжения с головы на бумагу.',
      'guides.c2_btn': 'Открыть руководство',
      'guides.c3_tag': 'Интерактивный инструмент',
      'guides.c3_title': 'Матрица Эйзенхауэра: приоритизация задач',
      'guides.c3_desc': 'Сортировка задач по срочности и важности для прекращения тушения пожаров.',
      'guides.c3_btn': 'Открыть инструмент',

      'faq.eyebrow': 'Перед началом',
      'faq.title': 'Часто задаваемые вопросы',
      'contact.eyebrow': 'Связаться',
      'contact.title': 'Буду рад общению',
      'contact.lead': 'Если у вас есть вопросы или вы хотите получить уведомление об открытии записи — напишите мне напрямую.',
      'contact.btn': 'Прямое сообщение в WhatsApp',
      'contact.sub': 'Личный ответ вс–чт · Доступен в WhatsApp',

      'back.home': 'Назад на главную',
      'print.btn': 'Печать / Сохранить в PDF',

      'dg.tag': 'Протокол принятия решений и практической ясности',
      'dg.title': 'Уверенная навигация: практическое руководство по принятию решений',
      'dg.lead': 'Структурированная 3-этапная методика для обретения внутренней уверенности, перехода от избегания к присутствию и запуска действий на жизненных перекрестках.',

      'bd.tag': 'Протокол ежедневной разгрузки ума и фокуса',
      'bd.title': 'Ежедневная выгрузка мыслей (Brain Dump): практическое руководство',
      'bd.lead': '10 минут непрерывного письма на бумаге. Без цензуры, без правок, без осуждения.',

      'em.title': 'Матрица Эйзенхауэра: приоритизация и порядок в мыслях',
      'em.lead': 'Простой способ отделить истинные приоритеты от суеты. Сортируйте задачи по срочности и важности, чтобы перестать тушить пожары и двигаться вперед.'
    },

    ar: {
      'skip': 'الانتقال إلى المحتوى الرئيسي',
      'nav.home': 'الرئيسية',
      'nav.about': 'عني',
      'nav.how': 'كيف يعمل',
      'nav.guides': 'الأدلة',
      'nav.packages': 'الباقات',
      'nav.faq': 'أسئلة شائعة',
      'nav.contact': 'اتصل بي',
      'nav.my_story': 'قصتي',
      'nav.fit_call': 'محادثة ملاءمة',

      'hero.badge': 'في مسار التدريب كمدرب شخصي ومشاركة رحلتي',
      'hero.title': 'الخروج من الضبابية. اتخاذ القرار. والعمل.',
      'hero.sub': 'لقاءات شخصية للتعامل مع النقاط التي تشعرون فيها بالعجز.<br>بلا وصفات سحرية — عملية صادقة ومتكافئة.',
      'hero.cta_wa': 'اضغط للحصول على التحديثات في واتساب',
      'hero.trust1': 'دراسة التدريب الشخصي بمنهج Co-Active',
      'hero.trust2': 'أدوات عملية بلا شعارات رنانة',
      'hero.trust3': 'تجربة حياة حقيقية في إعادة البناء',
      'hero.trust4': 'لقاءات في العيادة بمركز البلاد أو عبر زووم',

      'pain.eyebrow': 'هل يبدو شيء من هذا مألوفاً؟',
      'pain.title': 'عندما يثقل العقل، حتى القرارات البسيطة تتعطل',
      'pain.p1': 'عبء فكري وتشويش — كثرة المهام تجعل التمييز بين الأساسي والثانوي صعباً',
      'pain.p2': 'صعوبة الحسم — تردد لا نهائي يبقيك في نفس المكان',
      'pain.p3': 'دوران في حلقة مفرغة — بذل طاقة يومية هائلة دون تقدم ملموس',
      'pain.p4': 'واضح ما لم ينجح، لكن المسار إلى الأمام غير واضح',
      'pain.p5': 'فجوة بين المرغوب والموجود — فهم ما تحت سيطرتك وبناء خطوات عملية',
      'pain.p6': 'تفسير داخلي معيق — استعادة السيطرة وبناء عادات داعمة',
      'pain.note': 'هذه هي الأماكن التي تتجدد فيها حرية الاختيار وتتعزز',

      'how.eyebrow': 'العملية',
      'how.title': 'كيف يعمل',
      'how.lead': 'عملية منظمة خطوة بخطوة، بالوتيرة التي تناسبك:',
      'how.step1_t': '1. محادثة تعارف وتحديد التوقعات',
      'how.step1_p': 'فهم الوضع الحالي، والتأكد من الانسجام المتبادل وتحديد أهداف العمل.',
      'how.step2_t': '2. التعرف على العوائق',
      'how.step2_p': 'النظر في أنماط التفكير والفصل بين ما بيدك وما هو خارج عن إرادتك.',
      'how.step3_t': '3. اختيار المسار',
      'how.step3_p': 'انطلاقاً من الوضوح وحرية الاختيار، الخروج من دوامة التردد.',
      'how.step4_t': '4. الانطلاق نحو العمل والاستمرارية',
      'how.step4_p': 'ترجمة القرارات إلى خطوات يومية بسيطة وتثبيت عادات جديدة.',

      'guides.eyebrow': 'أدلة للعمل الذاتي',
      'guides.title': 'أدوات للوضوح وترتيب الأفكار',
      'guides.lead': 'أوراق عمل وتمارين قصيرة لتصفية الذهن. متاحة للقراءة والتحميل المباشر:',
      'guides.c1_tag': 'دليل + ورقة عمل',
      'guides.c1_title': 'الخروج من الشك: دليل اتخاذ القرارات',
      'guides.c1_desc': 'رسم الخيارات، تنقية التشويش الخارجي واتخاذ قرارات بوضوح.',
      'guides.c1_btn': 'فتح الدليل',
      'guides.c2_tag': 'تمرين كتابة + مؤقت',
      'guides.c2_title': 'التفريغ الذهني اليومي (Brain Dump)',
      'guides.c2_desc': 'تمرين بسيط لمدة 10 دقائق لتفريغ الحمل الذهني على الورق.',
      'guides.c2_btn': 'فتح الدليل',
      'guides.c3_tag': 'أداة تفاعلية لإدارة المهام',
      'guides.c3_title': 'مصفوفة أيزنهاور: ترتيب الأولويات',
      'guides.c3_desc': 'فرز المهام حسب الأهمية والإلحاح للتوقف عن إطفاء الحرائق والتركيز على ما ينفع.',
      'guides.c3_btn': 'فتح الأداة',

      'faq.eyebrow': 'قبل البدء',
      'faq.title': 'أسئلة شائعة',
      'contact.eyebrow': 'تواصل معي',
      'contact.title': 'يسعدني التواصل معكم',
      'contact.lead': 'لأية أسئلة أو أفكار أو للحصول على تحديث مع فتح جدول العيادة — راسلوني مباشرة.',
      'contact.btn': 'رسالة مباشرة عبر واتساب',
      'contact.sub': 'رد شخصي الأحد–الخميس · متاح عبر رسائل واتساب',

      'back.home': 'العودة للصفحة الرئيسية',
      'print.btn': 'طباعة / حفظ PDF',

      'dg.tag': 'بروتوكول اتخاذ القرارات والوضوح العملي',
      'dg.title': 'الملاحة بثقة: الدليل العملي لقرارات واضحة',
      'dg.lead': 'ثلاث خطوات عملية ومنظمة لبناء الثقة الداخلية، والانتقال من تجنب القرارات إلى الحضور القيادي، وإطلاق خطوات فعالة عند مفترقات الطرق.',

      'bd.tag': 'بروتوكول تحرير العبء الذهني والتركيز اليومي',
      'bd.title': 'التفريغ الذهني اليومي (Brain Dump): الدليل العملي',
      'bd.lead': '10 دقائق من الكتابة المتواصلة على ورقة وقلم. بلا تعديل، بلا رقابة وبلا أحكام مسبقة.',

      'em.title': 'مصفوفة أيزنهاور: ترتيب الأولويات والوضوح الذهني',
      'em.lead': 'طريقة بسيطة للفصل بين ما يتطلب تدخلاً حقيقياً وما يسبب توتراً لا داعي له. فرز المهام حسب الأهمية والإلحاح للتركيز على ما يدفعك للأمام.'
    },

    fr: {
      'skip': 'Passer au contenu principal',
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.how': 'Comment ça marche',
      'nav.guides': 'Guides',
      'nav.packages': 'Formules',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.my_story': 'Mon histoire',
      'nav.fit_call': 'Appel découverte',

      'hero.badge': 'En formation de coaching personnel et partage de mon parcours',
      'hero.title': 'Sortir du brouillard. Décider. Agir.',
      'hero.sub': 'Séances individuelles pour surmonter les moments de blocage.<br>Sans formules magiques — un dialogue honnête et direct.',
      'hero.cta_wa': 'Recevoir des contenus et actualités sur WhatsApp',
      'hero.trust1': 'Formation au coaching personnel Co-Active',
      'hero.trust2': 'Des outils pratiques sans slogans creux',
      'hero.trust3': 'Expérience vécue de reconstruction',
      'hero.trust4': 'Séances au cabinet au centre d’Israël ou sur Zoom',

      'pain.eyebrow': 'Est-ce que cela vous parle ?',
      'pain.title': 'Quand l’esprit est saturé, même les décisions simples se bloquent',
      'pain.p1': 'Surcharge mentale — trop de tâches, difficile de distinguer l’essentiel de l’accessoire',
      'pain.p2': 'Indécision — des doutes sans fin qui vous maintiennent sur place',
      'pain.p3': 'Plein gaz au point mort — un effort quotidien sans progrès visible',
      'pain.p4': 'Ce qui n’a pas marché est clair, mais la suite reste floue',
      'pain.p5': 'Écart entre désir et réalité — comprendre ce qui dépend de vous et avancer',
      'pain.p6': 'Voix critique interne — reprendre le contrôle et créer des habitudes saines',
      'pain.note': 'C’est précisément là que la liberté de choix se reconstruit et se renforce',

      'how.eyebrow': 'La démarche',
      'how.title': 'Comment ça marche',
      'how.lead': 'Un processus structuré étape par étape, à votre rythme :',
      'how.step1_t': '1. Entretien de cadrage et attentes',
      'how.step1_p': 'Faire le point, vérifier l’affinité mutuelle et définir les priorités de travail.',
      'how.step2_t': '2. Identifier les freins',
      'how.step2_p': 'Observer les schémas de pensée et séparer ce qui dépend de vous de ce qui n’en dépend pas.',
      'how.step3_t': '3. Choisir une direction',
      'how.step3_p': 'Sortir du cercle vicieux de l’hésitation et prendre des décisions alignées.',
      'how.step4_t': '4. Passer à l’action et ancrer la régularité',
      'how.step4_p': 'Traduire les décisions en gestes quotidiens et installer de nouvelles habitudes.',

      'guides.eyebrow': 'Guides pratiques',
      'guides.title': 'Outils pour la clarté et l’organisation de l’esprit',
      'guides.lead': 'Fiches de travail et exercices courts pour apaiser le bruit de fond. En accès libre :',
      'guides.c1_tag': 'Guide + Fiche de travail',
      'guides.c1_title': 'Sortir de l’incertitude : Guide de prise de décision',
      'guides.c1_desc': 'Cartographier les options, filtrer le bruit ambiant et décider avec clarté.',
      'guides.c1_btn': 'Ouvrir le guide',
      'guides.c2_tag': 'Exercice d’écriture + Minuteur',
      'guides.c2_title': 'Brain Dump quotidien : Faire de l’ordre dans sa tête',
      'guides.c2_desc': 'Exercice simple de 10 minutes pour décharger la charge mentale sur le papier.',
      'guides.c2_btn': 'Ouvrir le guide',
      'guides.c3_tag': 'Outil interactif de gestion des tâches',
      'guides.c3_title': 'Matrice d’Eisenhower : Prioriser et organiser',
      'guides.c3_desc': 'Trier les tâches selon l’urgence et l’importance pour arrêter d’éteindre des feux.',
      'guides.c3_btn': 'Ouvrir l’outil',

      'faq.eyebrow': 'Avant de commencer',
      'faq.title': 'Questions fréquentes',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Restons en contact',
      'contact.lead': 'Pour toute question ou pour être tenu informé lors de l’ouverture du cabinet — écrivez-moi directement.',
      'contact.btn': 'Message direct sur WhatsApp',
      'contact.sub': 'Réponse personnelle dim–jeu · Disponible sur WhatsApp',

      'back.home': 'Retour à l’accueil',
      'print.btn': 'Imprimer / Sauvegarder en PDF',

      'dg.tag': 'Protocole de prise de décision et de clarté pratique',
      'dg.title': 'Naviguer avec confiance : Le guide pratique des décisions claires',
      'dg.lead': 'Une méthode en trois étapes concrètes pour bâtir la confiance intérieure, passer de l’évitement à la présence et poser des actes justes aux tournants de la vie.',

      'bd.tag': 'Protocole de décharge mentale et de focus quotidien',
      'bd.title': 'Brain Dump quotidien : Le guide pratique',
      'bd.lead': '10 minutes d’écriture continue sur papier. Sans censure, sans retouche, sans jugement.',

      'em.title': 'Matrice d’Eisenhower : Priorisation et clarté d’esprit',
      'em.lead': 'Une méthode simple pour distinguer ce qui réclame une vraie attention du bruit stressant. Classez vos tâches par urgence et importance pour arrêter d’éteindre les feux et vous concentrer sur l’essentiel.'
    }
  };

  // Cache original Hebrew texts so switching back to 'he' restores everything exactly
  var originalTexts = {};

  function getSavedLang() {
    // 1. Check URL query param ?lang=
    try {
      var params = new URLSearchParams(window.location.search);
      var paramLang = params.get('lang');
      if (paramLang && (paramLang === 'he' || DICTIONARY[paramLang])) {
        return paramLang;
      }
    } catch (e) {}

    // 2. Check localStorage
    try {
      var saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved && (saved === 'he' || DICTIONARY[saved])) {
        return saved;
      }
    } catch (e) {}

    return 'he';
  }

  function setLanguage(lang) {
    if (lang !== 'he' && !DICTIONARY[lang]) {
      lang = 'he';
    }

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}

    // 1. Direction and language attribute
    var isRTL = (lang === 'he' || lang === 'ar');
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // 2. Update session disclaimer banner
    updateDisclaimer(lang);

    // 3. Update Language Switcher UI
    updateSwitcherUI(lang);

    // 4. Translate page elements
    applyTranslations(lang);

    // 5. Sync with Accessibility Toolbar if present
    if (typeof window.setA11yToolbarLanguage === 'function') {
      window.setA11yToolbarLanguage(lang);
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

  function applyTranslations(lang) {
    var dict = DICTIONARY[lang] || {};

    // Elements with data-i18n
    var els = document.querySelectorAll('[data-i18n]');
    els.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!originalTexts[key]) {
        originalTexts[key] = el.innerHTML;
      }

      if (lang === 'he') {
        el.innerHTML = originalTexts[key];
      } else if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Also translate specific common elements if present
    translateKnownElements(lang, dict);
  }

  function translateKnownElements(lang, dict) {
    if (lang === 'he') {
      // Revert if stored
      for (var selector in originalTexts) {
        if (selector.indexOf('.') === 0 || selector.indexOf('#') === 0) {
          var target = document.querySelector(selector);
          if (target && originalTexts[selector]) {
            target.innerHTML = originalTexts[selector];
          }
        }
      }
      return;
    }

    function trans(sel, val) {
      var node = document.querySelector(sel);
      if (node && val) {
        if (!originalTexts[sel]) {
          originalTexts[sel] = node.innerHTML;
        }
        node.innerHTML = val;
      }
    }

    // Index page elements
    trans('#hero .hero__badge span:last-child', dict['hero.badge']);
    trans('#hero h1', dict['hero.title']);
    trans('#hero .hero__sub.precert-only', dict['hero.sub']);
    trans('#hero .hero__cta .btn--wa span', dict['hero.cta_wa']);

    // Trust points
    var trustLis = document.querySelectorAll('#hero .hero__trust li span');
    if (trustLis.length >= 4) {
      if (!originalTexts['trust1']) originalTexts['trust1'] = trustLis[0].textContent;
      if (!originalTexts['trust2']) originalTexts['trust2'] = trustLis[1].textContent;
      if (!originalTexts['trust3']) originalTexts['trust3'] = trustLis[2].textContent;
      if (!originalTexts['trust4']) originalTexts['trust4'] = trustLis[3].textContent;

      if (dict['hero.trust1']) trustLis[0].textContent = dict['hero.trust1'];
      if (dict['hero.trust2']) trustLis[1].textContent = dict['hero.trust2'];
      if (dict['hero.trust3']) trustLis[2].textContent = dict['hero.trust3'];
      if (dict['hero.trust4']) trustLis[3].textContent = dict['hero.trust4'];
    }

    // Pain Section
    trans('#pain .eyebrow', dict['pain.eyebrow']);
    trans('#pain h2', dict['pain.title']);
    var painItems = document.querySelectorAll('#pain .pain span');
    if (painItems.length >= 6) {
      for (var i = 1; i <= 6; i++) {
        var k = 'pain.p' + i;
        if (!originalTexts[k]) originalTexts[k] = painItems[i - 1].textContent;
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

      var c3Badge = guideCards[2].querySelector('.guide-card__badge');
      var c3Title = guideCards[2].querySelector('.guide-card__title');
      var c3Desc = guideCards[2].querySelector('.guide-card__desc');
      var c3Btn = guideCards[2].querySelector('.btn');
      if (c3Badge && dict['guides.c3_tag']) c3Badge.textContent = dict['guides.c3_tag'];
      if (c3Title && dict['guides.c3_title']) c3Title.textContent = dict['guides.c3_title'];
      if (c3Desc && dict['guides.c3_desc']) c3Desc.textContent = dict['guides.c3_desc'];
      if (c3Btn && dict['guides.c3_btn']) c3Btn.textContent = dict['guides.c3_btn'];
    }

    // FAQ & Contact
    trans('#faq .eyebrow', dict['faq.eyebrow']);
    trans('#faq h2', dict['faq.title']);
    trans('#contact .eyebrow', dict['contact.eyebrow']);
    trans('#contact .precert-only h2', dict['contact.title']);
    trans('#contact .precert-only .lead', dict['contact.lead']);
    trans('#contact .precert-only .btn span', dict['contact.btn']);
    trans('#contact .cta-sub', dict['contact.sub']);

    // Guide Pages common buttons
    trans('.back-link span', dict['back.home']);
    trans('.action-btn[onclick="window.print()"] span', dict['print.btn']);
    var printBtnDirect = document.querySelector('.action-btn[onclick="window.print()"]');
    if (printBtnDirect && !printBtnDirect.querySelector('span') && dict['print.btn']) {
      if (!originalTexts['printBtnDirect']) originalTexts['printBtnDirect'] = printBtnDirect.lastChild.textContent;
      printBtnDirect.lastChild.textContent = ' ' + dict['print.btn'];
    }

    // Specific Guide Header translations
    var headerSubTag = document.querySelector('.header-sub-tag');
    var guideTitle = document.querySelector('.guide-title');
    if (headerSubTag || guideTitle) {
      if (document.title.indexOf('החלטות') !== -1 || window.location.pathname.indexOf('decision-guide') !== -1) {
        trans('.header-sub-tag', dict['dg.tag']);
        trans('.guide-title', dict['dg.title']);
        trans('.lead-manifesto', dict['dg.lead']);
      } else if (document.title.indexOf('Brain Dump') !== -1 || window.location.pathname.indexOf('brain-dump') !== -1) {
        trans('.header-sub-tag', dict['bd.tag']);
        trans('.guide-title', dict['bd.title']);
        trans('.lead-manifesto', dict['bd.lead']);
      } else if (document.title.indexOf('אייזנהאוור') !== -1 || window.location.pathname.indexOf('eisenhower') !== -1) {
        trans('.guide-title', dict['em.title']);
        trans('.lead-manifesto', dict['em.lead']);
      }
    }

    // Skip to main content link
    trans('.skip-to-content', dict['skip']);
    trans('.skip-link', dict['skip']);
  }

  function setupHeaderSwitchers() {
    // 1. Ensure any .lang container handles toggling and selecting
    document.addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('[data-lang-toggle]');
      if (toggleBtn) {
        e.stopPropagation();
        var menu = toggleBtn.nextElementSibling || document.querySelector('[data-lang-menu]');
        if (menu) {
          var isOpen = menu.getAttribute('data-open') === 'true';
          menu.setAttribute('data-open', !isOpen ? 'true' : 'false');
          toggleBtn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        }
        return;
      }

      var optBtn = e.target.closest('[data-lang-opt]');
      if (optBtn) {
        e.preventDefault();
        var chosenLang = optBtn.getAttribute('data-lang-opt');
        setLanguage(chosenLang);
        return;
      }

      // Click outside closes any open language menu
      var openMenus = document.querySelectorAll('[data-lang-menu][data-open="true"]');
      openMenus.forEach(function (m) {
        m.setAttribute('data-open', 'false');
      });
      var openToggles = document.querySelectorAll('[data-lang-toggle][aria-expanded="true"]');
      openToggles.forEach(function (t) {
        t.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Helper HTML markup generator for inserting language switcher into any header
  window.getAsafLangSwitcherHTML = function () {
    var cur = getSavedLang();
    var curName = LANG_NAMES[cur] || 'עברית';

    return [
      '<div class="lang">',
      '  <button type="button" class="lang__btn" data-lang-toggle aria-expanded="false" aria-haspopup="true" aria-label="בחירת שפה">',
      '    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;fill:currentColor;"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.6a15.6 15.6 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.7 1 1.3 2.4 1.7 4h-3.4c.4-1.6 1-3 1.7-4zM4.3 14a8 8 0 0 1 0-4h3a17.7 17.7 0 0 0 0 4h-3zm.8 2h2.6c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zm2.6-8H5.1a8 8 0 0 1 4-3.6A15.6 15.6 0 0 0 7.7 8zM12 20c-.7-1-1.3-2.4-1.7-4h3.4c-.4 1.6-1 3-1.7 4zm2.1-6H9.9a15.6 15.6 0 0 1 0-4h4.2a15.6 15.6 0 0 1 0 4zm.8 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.6a8 8 0 0 1-4 3.6zm1.8-5.6a17.7 17.7 0 0 0 0-4h3a8 8 0 0 1 0 4h-3z"/></svg>',
      '    <span data-lang-current>' + curName + '</span>',
      '  </button>',
      '  <div class="lang__menu" data-lang-menu data-open="false" role="menu">',
      '    <button type="button" class="lang__opt" data-lang-opt="he" role="menuitem" lang="he"><span class="flag">🇮🇱</span> עברית</button>',
      '    <button type="button" class="lang__opt" data-lang-opt="en" role="menuitem" lang="en"><span class="flag">🇬🇧</span> English</button>',
      '    <button type="button" class="lang__opt" data-lang-opt="ru" role="menuitem" lang="ru"><span class="flag">🇷🇺</span> Русский</button>',
      '    <button type="button" class="lang__opt" data-lang-opt="ar" role="menuitem" lang="ar"><span class="flag">🇸🇦</span> العربية</button>',
      '    <button type="button" class="lang__opt" data-lang-opt="fr" role="menuitem" lang="fr"><span class="flag">🇫🇷</span> Français</button>',
      '    <p class="lang__note">שים לב: המפגשים עצמם מתקיימים בעברית בלבד.</p>',
      '  </div>',
      '</div>'
    ].join('\n');
  };

  // Expose global API
  window.setSiteLanguage = setLanguage;
  window.getSiteLanguage = getSavedLang;

  // Initialize
  function init() {
    setupHeaderSwitchers();
    var cur = getSavedLang();
    setLanguage(cur);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
