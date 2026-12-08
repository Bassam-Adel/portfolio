// Portfolio & Credentials Interactive Data and VFX Engine

const PROJECTS = [
    {
        id: 'decode-platform',
        title: 'منصة شركة دي كود للحلول البرمجية (DeCode)',
        category: ['decode', 'web', 'ai'],
        badge: 'DeCode Official',
        summary: 'الموقع الرسمي ومنصة الخدمات لشركة DeCode المتخصصة في تطوير المواقع، الأنظمة الذكية، الهويات البصرية، وإدارة السوشيال ميديا.',
        tech: ['HTML5 / CSS3', 'JavaScript', 'Node.js / Express', 'PostgreSQL', 'Vercel'],
        liveUrl: 'https://decode-egypt.vercel.app/',
        coverFit: 'cover',
        images: [
            { src: 'assets/projects/decode-website-home.png', caption: 'الواجهة الرئيسية لموقع شركة DeCode' },
            { src: 'assets/projects/decode-website-about.png', caption: 'قسم من نحن في موقع DeCode' },
            { src: 'assets/projects/decode-website-services.png', caption: 'قسم الخدمات التي تقدمها شركة DeCode' },
            { src: 'assets/projects/decode-website-portfolio.png', caption: 'معرض أعمال موقع شركة DeCode' },
            { src: 'assets/projects/decode-website-tech-stack.png', caption: 'قسم التقنيات والأدوات المستخدمة في تطوير المشاريع' },
            { src: 'assets/projects/decode-website-why-us.png', caption: 'قسم لماذا يختار العملاء DeCode' },
            { src: 'assets/projects/decode-website-team.png', caption: 'قسم فريق DeCode' },
            { src: 'assets/projects/decode-website-process.png', caption: 'مراحل العمل من الفكرة حتى الإطلاق' },
            { src: 'assets/projects/decode-website-academy.png', caption: 'قسم أكاديمية DeCode التعليمية' },
            { src: 'assets/projects/decode-website-testimonials.png', caption: 'آراء العملاء وتجاربهم مع DeCode' },
            { src: 'assets/projects/decode-website-faq.png', caption: 'قسم الأسئلة الشائعة' },
            { src: 'assets/projects/decode-website-calculator.png', caption: 'حاسبة تقدير تكلفة المشروعات' },
            { src: 'assets/projects/decode-website-contact.png', caption: 'قسم معلومات التواصل ونموذج التواصل' }
        ],
        features: [
            'واجهة تفاعلية ثنائية اللغة (عربي / إنجليزي) بتصميم Dark Glassmorphism',
            'خلفية جزيئات شبكية تفاعلية (Canvas VFX) متجاوبة مع حركة المؤشر',
            'لوحة تحكم إدارية وباك إند Node.js + PostgreSQL لإدارة الطلبات والمشاريع',
            'تهيئة كاملة لمحركات البحث (SEO Schema & OpenGraph) واستضافة سحابية'
        ]
    },
    {
        id: 'dr-asmaa-fouad',
        title: 'الموقع الرسمي للدكتورة أسماء فؤاد',
        category: ['decode', 'web'],
        badge: 'Client Production',
        summary: 'منصة ثقافية وأدبية متكاملة تضم مجلة مقالات، سلايدر سينمائي ثلاثي الأبعاد، بوصلة قراءة، وصالون بودكاست بمشغل صوتي مدمج.',
        tech: ['Web Engineering', '3D UI/UX', 'Audio Player', 'SEO Optimization', 'DeCode x Pro4Egy'],
        liveUrl: 'https://www.dr-asmaa-fouad.com/',
        coverFit: 'cover',
        images: [
            { src: 'assets/projects/asmaa-01-hero.png', caption: 'الهيدر الفاخر والقوائم المنسدلة الذكية' },
            { src: 'assets/projects/asmaa-02-slider.png', caption: 'السلايدر السينمائي ثلاثي الأبعاد للمحتوى المميز' },
            { src: 'assets/projects/asmaa-04-compass.png', caption: 'بوصلة القراءة وترشيح الأسبوع التفاعلي' },
            { src: 'assets/projects/asmaa-05-podcast.png', caption: 'صالون البودكاست والمشغل الصوتي المدمج' },
            { src: 'assets/projects/asmaa-06-reader.png', caption: 'تجربة قراءة المقالات وقارئ الكتب المريح للعين' }
        ],
        features: [
            'تصميم بصري فاخر مع دعم الوضع الليلي والنهاري وتبديل سلس',
            'مشغل بودكاست مدمج ونافذة قراءة مخصصة للمقالات والكتب',
            'سلايدر ثلاثي الأبعاد وبوصلة ترشيحات تفاعلية لزيادة تفاعل القراء',
            'بنية سريعة ومتوافقة تماماً مع محركات البحث والهواتف الذكية'
        ]
    },
    {
        id: 'hics-portal',
        title: 'موقع المعهد العالي للعلوم التجارية بالمحلة الكبرى',
        category: ['web'],
        badge: 'Academic Portal',
        summary: 'المساهمة في تطوير وإدارة البنية التقنية والموقع الرسمي للمعهد وتوفير بوابات الخدمات الرقمية والنتائج للطلاب.',
        tech: ['Web Engineering', 'IT Infrastructure', 'Student Results Portal', 'Responsive UI'],
        liveUrl: 'https://hics.edu.eg/',
        coverFit: 'cover',
        images: [
            { src: 'assets/projects/hics-website.png', caption: 'الواجهة الرئيسية للبوابة الرسمية للمعهد' }
        ],
        features: [
            'تنظيم الأقسام الأكاديمية وشؤون الطلاب والخريجين ووحدة ضمان الجودة',
            'إتاحة بوابة البحث عن النتائج والخدمات الإلكترونية للطلاب',
            'دعم تعدد اللغات والوضع الليلي والنهاري لسهولة التصفح',
            'إدارة الشبكات والبنية التحتية التقنية بالمعهد'
        ]
    },
    {
        id: 'al-ekhlas-medical',
        title: 'نظام إدارة مجمع الإخلاص الطبي (Al-Ekhlas ERP)',
        category: ['systems', 'decode'],
        badge: '.NET 10 & WPF',
        summary: 'نظام إداري وطبي متكامل يعمل عبر الشبكة المحلية (LAN) لإدارة الاستقبال، الطوارئ (Triage)، المخزون الطبي، والإيرادات اليومية.',
        tech: ['C# / .NET 10', 'WPF Desktop', 'ASP.NET Core API', 'EF Core & JWT', 'LAN Multi-User'],
        coverFit: 'contain',
        images: [
            { src: 'assets/projects/alekhlas-brand.png', caption: 'الهوية البصرية وشعار نظام مجمع الإخلاص الطبي' },
            { src: 'assets/projects/alekhlas-logo.png', caption: 'الشعار الرسمي للتطبيق والواجهة المكتبية' }
        ],
        features: [
            'وحدة الاستقبال: حجز المواعيد، إصدار التذاكر، وإدارة قوائم الانتظار',
            'وحدة الطوارئ: استقبال الحالات، تقييم درجة الحرج (Triage)، والمتابعة اللحظية',
            'إدارة المخزن الطبي: تتبع المستلزمات، الصرف، وتنبيهات الحد الأدنى',
            'بنية Backend منفصلة بـ ASP.NET Core Web API مع مصادقة JWT وصلاحيات مستخدمين'
        ]
    },
    {
        id: 'social-pulse',
        title: 'منصة SocialPulse لأتمتة السوشيال ميديا وواتساب',
        category: ['ai', 'systems', 'decode'],
        badge: 'Electron & AI',
        summary: 'منظومة تسويق وأتمتة متكاملة تجمع بين برنامج سطح مكتب، إضافة متصفح Chrome، والتحكم بواتساب ويندوز مع مساعد ذكاء اصطناعي.',
        tech: ['Electron Desktop', 'Node.js / Express 5', 'WebSockets', 'Chrome Extension MV3', 'AI Assistant'],
        coverFit: 'contain',
        mockupIcon: '⚡',
        mockupSub: 'DeCode Social Commander & SocialPulse v3.0',
        images: [
            { src: 'assets/projects/socialpulse-icon.png', caption: 'أيقونة وشعار نظام DeCode SocialPulse' }
        ],
        features: [
            'إدارة موحدة لصفحات فيسبوك وإنستجرام وقنوات واتساب من شاشة واحدة',
            'ربط مباشر بتطبيق واتساب ويندوز مع دعم الإرسال الذكي وفواصل الأمان',
            'مساعد ذكاء اصطناعي لتوليد الكابشن والهاشتاجات ومحاكاة المجيب الآلي',
            'جدولة المنشورات، معاينة فورية لشكل البوست، ولوحة إحصائيات زوار وتفاعل'
        ]
    },
    {
        id: 'router-chef',
        title: 'برنامج RouterChef لإدارة وتشخيص الشبكات والراوتر',
        category: ['systems'],
        badge: 'C# / .NET 8 WPF',
        summary: 'تطبيق ويندوز احترافي لمراقبة الأجهزة المتصلة بالشبكة، تحليل استهلاك البيانات، تطبيق حصص يومية، وإدارة قواعد الجدار الناري.',
        tech: ['C# / .NET 8', 'WPF / MVVM', 'ARP & DNS Parser', 'WFP Firewall', 'MikroTik / UPnP'],
        coverFit: 'mockup',
        mockupIcon: '📡',
        mockupSub: 'RouterChef — Network & Gateway Control',
        images: [],
        features: [
            'فحص الشبكة (ARP Scanner) والتعرف التلقائي على الشركات المصنعة (OUI Lookup)',
            'مراقبة الترافيك اللحظي وتحليل حزم DNS وتصنيف الأجهزة المتصلة',
            'إدارة الحصص اليومية وجدولة الاتصال والتحكم عبر WFP Forward Firewall',
            'دعم التحكم في بوابات MikroTik و UPnP وتصدير تقارير الاستهلاك'
        ]
    },
    {
        id: 'decode-academy',
        title: 'أكاديمية دي كود للتدريب التقني (DeCode Academy)',
        category: ['decode', 'web'],
        badge: 'LMS Platform',
        summary: 'منصة تعليمية متكاملة (LMS) لإدارة الدورات التدريبية، الطلاب، الصلاحيات، الكوبونات، وبناء بورتفوليو عملي يؤهل لسوق العمل.',
        tech: ['React', 'Node.js / Express', 'Sequelize ORM', 'PostgreSQL / SQLite', 'JWT & RBAC'],
        liveUrl: 'https://decode-egypt.vercel.app/academy.html',
        previewUrl: 'https://decode-egypt.vercel.app/academy.html',
        coverFit: 'cover',
        images: [
            { src: 'assets/projects/decode-academy-banner.jpg', caption: 'البانر الرسمي لحملات وبرامج أكاديمية دي كود' },
            { src: 'assets/projects/decode-academy-logo.png', caption: 'الشعار والهوية البصرية لأكاديمية دي كود' }
        ],
        features: [
            'نظام إدارة تعلم (LMS) متكامل بواجهة React سريعة الاستجابة',
            'Backend احترافي مع تحكم في الصلاحيات (RBAC)، الكوبونات، وإدارة الطلبات',
            'تأمين APIs عبر Helmet و Rate Limiting وتشفير كلمات المرور',
            'تصميم متكامل للهوية البصرية (وضع ليلي ونهاري)'
        ]
    },
    {
        id: 'masar-system',
        title: 'منظومة مسار التعليمية (Masar Edu System)',
        category: ['decode', 'web', 'systems'],
        badge: 'Electron & Web',
        summary: 'نظام تعليمي وإداري هجين يعمل كمنصة ويب وتطبيق سطح مكتب Electron لإدارة المحتوى والطلاب والتراخيص مع مزامنة سحابية.',
        tech: ['React + Vite', 'Electron Desktop', 'Supabase / Firebase', 'Hardware License Lock'],
        liveUrl: 'https://decode-egypt.vercel.app/edu-system.html',
        previewUrl: 'https://decode-egypt.vercel.app/edu-system.html',
        coverFit: 'contain',
        images: [
            { src: 'assets/projects/masar-logo.png', caption: 'شعار منظومة مسار التعليمية وتطبيق سطح المكتب' },
            { src: 'assets/projects/masar-hero.png', caption: 'عنصر الواجهة المرئية لمنظومة مسار' }
        ],
        features: [
            'تطبيق سطح مكتب مبني بـ Electron + React مع حزم تثبيت تلقائية لنظام ويندوز',
            'نظام حماية وتفعيل بالتراخيص المرتبطة بالهاردوير (Hardware Lock)',
            'إدارة الطلاب، الاختبارات، الدرجات، والمحتوى التعليمي بسلاسة',
            'مزامنة سحابية لحظية مع قواعد بيانات Firebase و PostgreSQL'
        ]
    },
    {
        id: 'zakerly-bot',
        title: 'المساعد الذكي وبوت ذاكرلي الطلابي (@Bassiyobot)',
        category: ['ai', 'web'],
        badge: 'AI & Telegram Bot',
        summary: 'بوت تيليجرام وخدمة ويب ذكية لخدمة طلاب المعهد، يدعم تلخيص المحاضرات، قراءة ملفات Word/PDF، وتحويل النصوص إلى صوت بشري.',
        tech: ['TypeScript', 'Grammy Bot', 'Prisma ORM', 'Express 5', 'Edge-TTS & LLM APIs'],
        liveUrl: 'https://t.me/Bassiyobot',
        coverFit: 'contain',
        images: [
            { src: 'assets/projects/zakerly-bot.jpg', caption: 'الهوية المعتمدة للبوت والخدمات الطلابية (HICS)' }
        ],
        features: [
            'مبني بـ TypeScript ومكتبة Grammy لإدارة المحادثات التفاعلية والقوائم',
            'قراءة ومعالجة ملفات المحاضرات (DOCX / Mammoth) وتوليد ملخصات ذكية',
            'تحويل المحاضرات والشروحات إلى ملفات صوتية MP3 عبر Edge-TTS و FFmpeg',
            'لوحة تحكم إدارية عبر Telegram لإضافة المواد، الشيتات، والإشعارات الجماعية'
        ]
    },
    {
        id: 'mec-mod',
        title: 'موقع ولانشر مود صراع الشرق الأوسط 3 (MEC)',
        category: ['systems', 'web'],
        badge: 'C# WPF & Web',
        summary: 'منظومة متكاملة لمود لعبة Generals Zero Hour تشمل الموقع الرسمي وتطبيق Launcher احترافي بـ C# و WPF مع نظام رتب عسكرية وتحديث تلقائي.',
        tech: ['C# / .NET / WPF', 'Firebase Realtime', 'Auto-Updater', 'GitHub Pages'],
        liveUrl: 'https://bassam-adel.github.io/MEC-WebSite/',
        previewUrl: 'https://bassam-adel.github.io/MEC-WebSite/',
        coverFit: 'cover',
        images: [
            { src: 'assets/projects/mec-launcher.png', caption: 'واجهة لانشر سطح المكتب ونظام الرتب العسكرية والأصدقاء' },
            { src: 'assets/projects/mec-website.png', caption: 'الموقع الرسمي لمود صراع الشرق الأوسط 3' },
            { src: 'assets/projects/mec-mode.png', caption: 'شاشة التحميل والهوية البصرية داخل المود' }
        ],
        features: [
            'تطبيق سطح مكتب WPF متكامل لعرض السيرفرات واللاعبين المتصلين لحظياً',
            'نظام رتب عسكرية ونقاط خبرة (XP) وقائمة أصدقاء عبر Firebase Realtime',
            'آلية تحديث تلقائي لملفات اللعبة واللانشر بضغطة زر',
            'موقع تعريفي تفاعلي لاستعراض المميزات وسجل الإصدارات والتحميل'
        ]
    },
    {
        id: 'shop-system',
        title: 'نظام إدارة المحلات والكاشير (Shop System POS)',
        category: ['systems'],
        badge: 'Python & PyQt5',
        summary: 'تطبيق سطح مكتب سريع لنقاط البيع وإدارة المحلات التجارية باللغة العربية، يدعم الباركود، الفواتير الحرارية، المخزن، والمصروفات.',
        tech: ['Python 3', 'PyQt5 GUI', 'SQLite', 'ESC/POS Receipts', 'Barcode & QR / Excel'],
        coverFit: 'mockup',
        mockupIcon: '🧾',
        mockupSub: 'Shop System — POS, Inventory & Accounting',
        images: [],
        features: [
            'شاشة كاشير سريعة تدعم قراءة وطباعة الباركود ورموز QR',
            'طباعة فواتير حرارية مباشرة (ESC/POS) وتصدير تقارير PDF و Excel',
            'وحدات متكاملة للمنتجات، المشتريات، الموردين، العملاء، والموظفين',
            'دعم كامل للغة العربية (RTL) والسمات المخصصة مع قاعدة بيانات محلية'
        ]
    },
    {
        id: 'domino-king',
        title: 'لعبة ملك الدومينو (Domino\'s King — AI & P2P)',
        category: ['web', 'ai'],
        badge: 'Game & WebRTC',
        summary: 'لعبة دومينو تفاعلية للويب والأندرويد مزودة بمحرك ذكاء اصطناعي للعب الفردي، ونظام لعب جماعي مباشر P2P بدون سيرفر وسيط.',
        tech: ['JavaScript ES Modules', 'PeerJS (WebRTC)', 'Game AI', 'Capacitor Android'],
        coverFit: 'mockup',
        mockupIcon: '🁱',
        mockupSub: 'Domino\'s King — P2P Multiplayer & AI Engine',
        images: [],
        features: [
            'محرك قواعد دومينو كامل وفصل منطق اللعبة عن الواجهة الصوتية والمرئية',
            'خصم ذكاء اصطناعي لحساب أفضل الحركات المتاحة',
            'لعب ثنائي مباشر عبر الشبكة باستخدام PeerJS WebRTC P2P',
            'تهيئة للتغليف كتطبيق أندرويد عبر Capacitor'
        ]
    },
    {
        id: 'pharmacare-erp',
        title: 'نظام إدارة المخازن وشركات الأدوية (PharmaCare ERP)',
        category: ['systems'],
        badge: 'Healthcare ERP',
        summary: 'نظام إداري ومحاسبي لشركات ومخازن الأدوية لتتبع التشغيلات وتواريخ الصلاحية، فواتير الموردين، والتقارير المالية الدقيقة.',
        tech: ['C# / .NET', 'SQLite / PostgreSQL', 'Batch & Expiry Tracking', 'Financial Reports'],
        coverFit: 'mockup',
        mockupIcon: '💊',
        mockupSub: 'PharmaCare ERP — Inventory & Pharma Compliance',
        images: [],
        features: [
            'تتبع دقيق لأرقام التشغيلات (Batches) وتنبيهات قرب انتهاء الصلاحية',
            'إدارة فواتير الشراء والمبيعات والمرتجعات وحسابات الموردين والعملاء',
            'تقارير جرد وأرباح تفصيلية لدعم القرار الإداري'
        ]
    },
    {
        id: 'vfx-media',
        title: 'المؤثرات البصرية والإعلانات الدعائية (VFX & AI Media)',
        category: ['vfx', 'decode', 'ai'],
        badge: 'VFX & Motion',
        summary: 'إنتاج فيديوهات ترويجية ومؤثرات بصرية سينمائية ودمج الصوتيات والموسيقى بالذكاء الاصطناعي للحملات الإعلانية والعلامات التجارية.',
        tech: ['After Effects', 'Premiere Pro', 'Photoshop', 'AI Video & Audio'],
        liveUrl: 'https://decode-egypt.vercel.app/',
        coverFit: 'cover',
        images: [
            { src: 'assets/brand/decode-banner.jpg', caption: 'نماذج الهوية البصرية والمؤثرات الدعائية لعلامة DeCode' }
        ],
        features: [
            'مونتاج ومؤثرات بصرية (VFX Compositing) للإعلانات والريلز التسويقية',
            'تصميم الهويات البصرية وبوسترات السوشيال ميديا باحترافية',
            'توظيف أدوات الذكاء الاصطناعي لتوليد المؤثرات الصوتية والبصرية'
        ]
    }
];

const CERTIFICATES = [
    {
        id: 'cert-cpp',
        icon: '💻',
        issuer: 'منصة المبرمج محمد أبو هدهود',
        title: 'البرمجة بلغة C++ (المستوى الأول والثاني والثالث)',
        category: 'أساسيات البرمجة وهيكلة الكود',
        summary: 'إتقان أساسيات الخوارزميات، التفكير المنطقي وحل المشكلات (Problem Solving)، الدوال، المصفوفات، المؤشرات، وبناء البرامج بلغة C++.',
        skills: ['C++', 'Algorithms', 'Problem Solving', 'Clean Logic'],
        image: 'assets/certificates/cpp.jpg'
    },
    {
        id: 'cert-mcit',
        icon: '🌐',
        issuer: 'وزارة الاتصالات وتكنولوجيا المعلومات المصرية (MCIT)',
        title: 'تطوير واجهات الويب (HTML & CSS)',
        category: 'تطوير الويب وتصميم الواجهات',
        summary: 'منحة تدريبية معتمدة لبناء صفحات ويب احترافية متجاوبة مع جميع الشاشات وفق المعايير القياسية الحديثة للويب.',
        skills: ['HTML5', 'CSS3', 'Responsive Design', 'UI Layout'],
        image: 'assets/certificates/mcit-web.jpg'
    },
    {
        id: 'cert-google',
        icon: '📈',
        issuer: 'Google Digital Garage',
        title: 'أساسيات التسويق الرقمي (Fundamentals of Digital Marketing)',
        category: 'التسويق الرقمي وتحسين محركات البحث',
        summary: 'شهادة معتمدة من Google تغطي استراتيجيات التواجد الرقمي، تحسين محركات البحث (SEO)، تحليلات الويب، والحملات الإعلانية.',
        skills: ['SEO', 'Digital Strategy', 'Analytics', 'Content Growth'],
        image: 'assets/certificates/google-marketing.jpg'
    },
    {
        id: 'cert-icdl',
        icon: '🏅',
        issuer: 'ICDL Foundation',
        title: 'الرخصة الدولية لقيادة الحاسب الآلي (ICDL)',
        category: 'المهارات المكتبية والتقنية الأساسية',
        summary: 'اعتماد دولي في إدارة أنظمة الحاسب، معالجة البيانات، الجداول الحسابية، العروض التقديمية، وأساسيات الشبكات والأمان الرقمي.',
        skills: ['Office Suite', 'Data Handling', 'IT Fundamentals', 'Cyber Hygiene'],
        image: 'assets/certificates/icdl.jpg'
    }
];

// Category Label Map for Filter Buttons
const FILTER_LABELS = {
    all: 'جميع الأعمال',
    ai: 'الذكاء الاصطناعي AI',
    systems: 'أنظمة سطح المكتب و ERP',
    web: 'مواقع ومنصات ويب',
    decode: 'منصات وأعمال DeCode',
    vfx: 'المؤثرات البصرية VFX'
};

// State for active lightbox
let activeProject = null;
let activeImageIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    setupLanguage();
    setupContentProtection();
    renderFilters();
    renderProjects('all');
    renderCertificates();
    setupPersonalPhoto();
    setupMobileMenu();
    setupCursorAura();
    setupParticles();
    setupKeyboardNav();
});

function setupContentProtection() {
    document.addEventListener('contextmenu', (event) => event.preventDefault());
    document.addEventListener('selectstart', (event) => event.preventDefault());
    document.addEventListener('dragstart', (event) => event.preventDefault());
    document.addEventListener('copy', (event) => event.preventDefault());
    document.addEventListener('cut', (event) => event.preventDefault());

    document.addEventListener('keydown', (event) => {
        const key = event.key.toLowerCase();
        const blockedShortcut =
            event.key === 'F12' ||
            ((event.ctrlKey || event.metaKey) && ['u', 's', 'p', 'a', 'c', 'x'].includes(key)) ||
            ((event.ctrlKey || event.metaKey) && event.shiftKey && ['i', 'j', 'c'].includes(key));

        if (blockedShortcut) event.preventDefault();
    });
}

const TRANSLATIONS = {
    ar: {
        navAbout: 'نبذة عني', navPortfolio: 'معرض الأعمال', navSkills: 'المهارات', navExperience: 'الخبرات',
        navCredentials: 'الشهادات', navContact: 'تواصل معي', navCv: '📄 السيرة الذاتية PDF',
        heroTitle: 'مطور ومبرمج ومصمم مؤثرات بصرية',
        heroText: 'مطور برمجيات متخصص في بناء الأنظمة المتكاملة (Web, Desktop ERP/POS, Electron) ودمج الحلول الذكية في التطبيقات، مع خبرة عملية في إدارة البنية التقنية وإنتاج المؤثرات البصرية وتصميم التجربة البصرية.',
        heroPortfolio: '🚀 استكشف معرض الأعمال', heroCv: '📄 عرض وحفظ السيرة الذاتية PDF', heroWhatsapp: '💬 تواصل واتساب',
        stat1: 'مشروعاً ونظاماً برمجياً منفذاً', stat2: 'بناء الوكلاء الأذكياء وربط APIs', stat3: 'أنظمة ERP/POS وتطبيقات Full-Stack', stat4: 'مؤثرات بصرية وتجربة مستخدم راقية',
        aboutTitle: '👨‍💻 نبذة عني (About Me)', aboutSub: 'الجمع بين الهندسة البرمجية المتينة، التقنيات الحديثة، والإخراج البصري الاحترافي.',
        metaLocationLabel: '📍 الموقع', metaLocation: 'كفر الزيات، الغربية، مصر',
        metaWorkLabel: '💼 نظام العمل', metaWork: 'حضوري أو عن بُعد (Remote)',
        metaDegreeLabel: '🎓 المؤهل', metaDegree: 'بكالوريوس نظم المعلومات (MIS)',
        metaLanguagesLabel: '🗣️ اللغات', metaLanguages: 'العربية (أم) • الإنجليزية (جيد جداً)',
        portfolioTitle: '💼 معرض الأعمال والمشاريع المنفذة', portfolioSub: 'اضغط على أي مشروع لاستعراض معرض الصور الكامل والتفاصيل التقنية أو المعاينة الحية.',
        skillsTitle: '⚡ المهارات التقنية وأدوات التطوير', skillsSub: 'مجموعة متكاملة من تقنيات تطوير الويب، سطح المكتب، البرمجيات، والإنتاج البصري.',
        experienceTitle: '🏢 الخبرات العملية', credentialsTitle: '🎓 المؤهل الدراسي والشهادات',
        skillAi: '🤖 الذكاء الاصطناعي (AI & Agents)', skillWeb: '🌐 تطوير الويب وقواعد البيانات',
        skillDesktop: '💻 تطبيقات سطح المكتب والأنظمة', skillVfx: '🎬 المؤثرات البصرية والجرافيك (VFX)',
        exp1Title: 'مؤسس ومطور برمجيات — دي كود (DeCode)', exp1Sub: 'شركة برمجيات وتصميم وتدريب | مستمر',
        exp1Text: 'قيادة تطوير مواقع الويب، تطبيقات سطح المكتب (ERP/POS/Medical)، أنظمة الأتمتة والذكاء الاصطناعي، وإنتاج الحملات الإعلانية والمؤثرات البصرية.',
        exp2Title: 'مدير تكنولوجيا المعلومات (IT Manager)', exp2Sub: 'المعهد العالي للعلوم التجارية بالمحلة الكبرى | لمدة سنة',
        exp2Text: 'إدارة البنية التحتية التقنية والشبكات، والمساهمة في تطوير الموقع الرسمي للمعهد (hics.edu.eg) والخدمات الرقمية ونتائج الطلاب.',
        exp3Title: 'مصمم جرافيك ومونتاج (Graphic & Motion Designer)', exp3Sub: 'Mohsen Agency — المحلة الكبرى | لمدة سنتين',
        exp3Text: 'تصميم الهويات البصرية، إعلانات السوشيال ميديا، وتحرير الفيديوهات الترويجية والمؤثرات البصرية للعلامات التجارية.',
        footerTitle: 'جاهز للمشاركة في بناء مشاريعكم القادمة', footerLocation: 'كفر الزيات، محافظة الغربية، مصر — متاح للعمل الحضوري أو عن بُعد (Remote)'
    },
    en: {
        navAbout: 'About', navPortfolio: 'Portfolio', navSkills: 'Skills', navExperience: 'Experience',
        navCredentials: 'Credentials', navContact: 'Contact', navCv: '📄 CV PDF',
        heroTitle: 'Software Developer & Programmer • Visual Effects Designer',
        heroText: 'A software developer specializing in integrated systems (Web, Desktop ERP/POS, Electron) and smart application solutions, with practical experience in technical infrastructure, visual effects, and visual experience design.',
        heroPortfolio: '🚀 Explore Portfolio', heroCv: '📄 View & Save CV PDF', heroWhatsapp: '💬 WhatsApp',
        stat1: 'Delivered projects and software systems', stat2: 'AI agents and API integration', stat3: 'ERP/POS systems and Full-Stack apps', stat4: 'Visual effects and polished UX',
        aboutTitle: '👨‍💻 About Me', aboutSub: 'A combination of robust software engineering, modern technologies, and professional visual production.',
        metaLocationLabel: '📍 Location', metaLocation: 'Kafr El-Zayat, Gharbia, Egypt',
        metaWorkLabel: '💼 Work Mode', metaWork: 'On-site or Remote',
        metaDegreeLabel: '🎓 Degree', metaDegree: 'Bachelor of Management Information Systems (MIS)',
        metaLanguagesLabel: '🗣️ Languages', metaLanguages: 'Arabic (Native) • English (Very Good)',
        portfolioTitle: '💼 Portfolio & Projects', portfolioSub: 'Click any project to explore its full gallery, technical details, or live preview.',
        skillsTitle: '⚡ Technical Skills & Development Tools', skillsSub: 'A complete set of skills across web, desktop, software development, and visual production.',
        experienceTitle: '🏢 Professional Experience', credentialsTitle: '🎓 Education & Certifications',
        skillAi: '🤖 AI & Agents', skillWeb: '🌐 Web Development & Databases',
        skillDesktop: '💻 Desktop Applications & Systems', skillVfx: '🎬 Visual Effects & Graphic Design',
        exp1Title: 'Founder & Software Developer — DeCode', exp1Sub: 'Software, design and training company | Present',
        exp1Text: 'Leading web development, desktop applications (ERP/POS/Medical), automation and AI systems, advertising campaigns, and visual effects.',
        exp2Title: 'IT Manager', exp2Sub: 'Higher Institute of Commercial Sciences, El-Mahalla | 1 year',
        exp2Text: 'Managed technical infrastructure and networks, and contributed to the institute website (hics.edu.eg), digital services, and student results.',
        exp3Title: 'Graphic & Motion Designer', exp3Sub: 'Mohsen Agency — El-Mahalla | 2 years',
        exp3Text: 'Designed brand identities, social media advertising, promotional videos, and visual effects.',
        footerTitle: 'Ready to build your next project', footerLocation: 'Kafr El-Zayat, Gharbia, Egypt — Available for on-site or remote work'
    }
};

function setupLanguage() {
    const saved = localStorage.getItem('portfolio-language');
    let language = saved === 'en' ? 'en' : 'ar';
    const button = document.getElementById('language-toggle');
    if (!button) return;

    const applyLanguage = (next) => {
        language = next;
        document.documentElement.lang = next;
        document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
        button.textContent = next === 'ar' ? 'EN' : 'AR';
        button.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل للعربية');
        localStorage.setItem('portfolio-language', next);

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.dataset.i18n;
            if (TRANSLATIONS[next][key]) element.textContent = TRANSLATIONS[next][key];
        });

        if (next === 'en') {
            Object.assign(FILTER_LABELS, {
                all: 'All Projects', ai: 'AI & Automation', systems: 'Desktop & ERP Systems',
                web: 'Web Platforms', decode: 'DeCode Projects', vfx: 'Visual Effects'
            });
            document.title = 'Bassam Adel Fattouh | Software Developer & Programmer • VFX Designer';
        } else {
            Object.assign(FILTER_LABELS, {
                all: 'جميع الأعمال', ai: 'الذكاء الاصطناعي AI', systems: 'أنظمة سطح المكتب و ERP',
                web: 'مواقع ومنصات ويب', decode: 'منصات وأعمال DeCode', vfx: 'المؤثرات البصرية VFX'
            });
            document.title = 'بسام عادل فتوح | مطور ومبرمج ومصمم مؤثرات بصرية VFX';
        }

        renderFilters();
        renderCertificates();
    };

    button.addEventListener('click', () => applyLanguage(language === 'ar' ? 'en' : 'ar'));
    applyLanguage(language);
}

function setupPersonalPhoto() {
    const img = document.getElementById('profile-photo');
    const fallback = document.getElementById('profile-fallback');
    if (!img) return;
    img.addEventListener('load', () => {
        img.classList.remove('hidden');
        if (fallback) fallback.classList.add('hidden');
    });
    img.addEventListener('error', () => {
        img.classList.add('hidden');
        if (fallback) fallback.classList.remove('hidden');
    });
    // Trigger check in case already cached
    if (img.complete && img.naturalWidth > 0) {
        img.classList.remove('hidden');
        if (fallback) fallback.classList.add('hidden');
    }
}

function renderFilters() {
    const container = document.getElementById('filter-tabs');
    if (!container) return;

    const counts = { all: PROJECTS.length };
    Object.keys(FILTER_LABELS).forEach((key) => {
        if (key !== 'all') {
            counts[key] = PROJECTS.filter((p) => p.category.includes(key)).length;
        }
    });

    container.innerHTML = Object.entries(FILTER_LABELS)
        .map(([key, label], idx) => `
            <button class="tab-btn ${idx === 0 ? 'active' : ''}" data-filter="${key}">
                ${label} (${counts[key]})
            </button>
        `)
        .join('');

    container.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

function buildCardVisual(project, bgIndex) {
    const hasImages = project.images && project.images.length > 0;
    const countPill = hasImages && project.images.length > 1
        ? `<span class="gallery-count-pill">📸 ${project.images.length} صور</span>`
        : '';

    if (hasImages && project.coverFit !== 'mockup') {
        const fitClass = project.coverFit === 'contain' ? 'contain-fit' : '';
        return `
            <div class="card-visual" onclick="openProjectModal('${project.id}')">
                <img class="card-visual-img ${fitClass}" src="${project.images[0].src}" alt="${project.title}" loading="lazy" />
                <div class="card-visual-overlay"></div>
                <span class="card-cat-pill">${project.badge}</span>
                ${countPill}
            </div>
        `;
    }

    const bgClass = `mockup-bg-${(bgIndex % 4) + 1}`;
    const icon = project.mockupIcon || '🚀';
    const sub = project.mockupSub || project.badge;
    return `
        <div class="card-visual ${bgClass}" onclick="openProjectModal('${project.id}')">
            <div class="card-visual-grid"></div>
            <span class="card-cat-pill">${project.badge}</span>
            ${countPill}
            <div class="mockup-window">
                <div class="mockup-dots"><span></span><span></span><span></span></div>
                <div class="mockup-caption">
                    <span style="font-size:1.65rem;">${icon}</span>
                    <div>
                        <div>${project.title.split('(')[0].trim()}</div>
                        <div class="mockup-caption-sub">${sub}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderProjects(filter) {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    const list = filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category.includes(filter));

    grid.innerHTML = list.map((p, i) => {
        const tagsHtml = p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('');
        const previewBtn = p.previewUrl
            ? `<button class="action-btn action-preview" onclick="openPreview('${escapeAttr(p.title)}', '${p.previewUrl}')">👁 معاينة حية</button>`
            : '';
        const liveBtn = p.liveUrl
            ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="action-btn action-live">🔗 فتح الرابط</a>`
            : '';

        return `
            <article class="vfx-card">
                ${buildCardVisual(p, i)}
                <div class="card-body">
                    <h3>${p.title}</h3>
                    <p>${p.summary}</p>
                    <div class="tech-tags">${tagsHtml}</div>
                    <div class="card-footer-actions">
                        <button class="action-btn action-details" onclick="openProjectModal('${p.id}')">
                            🔍 التفاصيل${p.images.length ? ' والصور' : ''}
                        </button>
                        ${previewBtn}
                        ${liveBtn}
                    </div>
                </div>
            </article>
        `;
    }).join('');

    attachCardTiltVFX();
}

function renderCertificates() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;

    grid.innerHTML = CERTIFICATES.map((cert) => `
        <article class="cert-card">
            <div class="cert-top">
                <span class="cert-issuer">${cert.issuer}</span>
                <span class="cert-icon">${cert.icon}</span>
            </div>
            <h4>${cert.title}</h4>
            <p>${cert.summary}</p>
            <button class="action-btn action-preview" onclick="openCertificateModal('${cert.id}')">
                📜 عرض تفاصيل الشهادة
            </button>
        </article>
    `).join('');
}

// Project Case Study & Lightbox Modal
function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    activeProject = project;
    activeImageIndex = 0;

    document.getElementById('case-title').textContent = project.title;
    document.getElementById('case-summary').textContent = project.summary;
    document.getElementById('case-tags').innerHTML = project.tech
        .map((t) => `<span class="tech-tag">${t}</span>`)
        .join('');
    document.getElementById('case-features').innerHTML = project.features
        .map((f) => `<li>✅ ${f}</li>`)
        .join('');

    const actions = document.getElementById('case-actions');
    actions.innerHTML = '';
    if (project.previewUrl) {
        actions.innerHTML += `<button class="btn btn-glass" onclick="closeCaseModal(); openPreview('${escapeAttr(project.title)}', '${project.previewUrl}')">👁 معاينة حية داخل الصفحة</button>`;
    }
    if (project.liveUrl) {
        actions.innerHTML += `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-neon">🔗 فتح المشروع في تبويب جديد</a>`;
    }

    renderCaseGallery();
    document.getElementById('case-modal').classList.add('open');
}

function renderCaseGallery() {
    const stage = document.getElementById('gallery-stage');
    const thumbs = document.getElementById('gallery-thumbs');
    const caption = document.getElementById('gallery-caption');

    if (!activeProject || !activeProject.images || activeProject.images.length === 0) {
        stage.innerHTML = `
            <div style="padding:2.5rem; text-align:center; color:var(--text-dim);">
                <div style="font-size:3rem; margin-bottom:0.5rem;">${activeProject?.mockupIcon || '💻'}</div>
                <div style="font-weight:800; color:#fff; margin-bottom:0.35rem;">لا توجد لقطات شاشة مرفقة لهذا المشروع حالياً</div>
                <div style="font-size:0.86rem;">يمكن إضافة صور الواجهات داخل مجلد <code>assets/projects/</code> لعرضها هنا تلقائياً.</div>
            </div>
        `;
        thumbs.innerHTML = '';
        caption.textContent = '';
        return;
    }

    const current = activeProject.images[activeImageIndex];
    const navButtons = activeProject.images.length > 1
        ? `
            <button class="gallery-nav-btn prev" onclick="stepGallery(-1)" aria-label="السابق">›</button>
            <button class="gallery-nav-btn next" onclick="stepGallery(1)" aria-label="التالي">‹</button>
        `
        : '';

    stage.innerHTML = `
        <img src="${current.src}" alt="${current.caption}" />
        ${navButtons}
    `;
    caption.textContent = `${activeImageIndex + 1} / ${activeProject.images.length} — ${current.caption}`;

    thumbs.innerHTML = activeProject.images.length > 1
        ? activeProject.images.map((img, idx) => `
            <img class="gallery-thumb ${idx === activeImageIndex ? 'active' : ''}"
                 src="${img.src}" alt="${img.caption}" onclick="setGalleryIndex(${idx})" />
        `).join('')
        : '';
}

function stepGallery(delta) {
    if (!activeProject || !activeProject.images.length) return;
    activeImageIndex = (activeImageIndex + delta + activeProject.images.length) % activeProject.images.length;
    renderCaseGallery();
}

function setGalleryIndex(idx) {
    activeImageIndex = idx;
    renderCaseGallery();
}

function closeCaseModal() {
    document.getElementById('case-modal').classList.remove('open');
    activeProject = null;
}

// Certificate Preview Modal
function openCertificateModal(certId) {
    const cert = CERTIFICATES.find((c) => c.id === certId);
    if (!cert) return;

    document.getElementById('cert-modal-title').textContent = cert.title;
    const body = document.getElementById('cert-modal-body');
    const skillsHtml = cert.skills.map((s) => `<span class="tech-tag">${s}</span>`).join('');

    body.innerHTML = `
        <div class="cert-display-box">
            <img id="cert-real-img" src="${cert.image}" alt="${cert.title}" class="hidden" />
            <div id="cert-styled-card">
                <div style="font-size:3rem; margin-bottom:0.6rem;">${cert.icon}</div>
                <div style="color:var(--cyan); font-weight:800; font-size:0.92rem; margin-bottom:0.4rem;">${cert.issuer}</div>
                <h3 style="font-size:1.35rem; color:#fff; margin-bottom:0.7rem;">${cert.title}</h3>
                <p style="color:var(--text-dim); max-width:560px; margin:0 auto 1.1rem;">${cert.summary}</p>
                <div class="tech-tags" style="justify-content:center; margin-bottom:1rem;">${skillsHtml}</div>
                <div style="font-size:0.82rem; color:var(--emerald); font-weight:700;">
                    ✔ حاصل عليها: بسام عادل فتوح — متاحة كنسخة رسمية عند التقديم
                </div>
            </div>
        </div>
    `;

    const imgEl = document.getElementById('cert-real-img');
    imgEl.addEventListener('load', () => {
        imgEl.classList.remove('hidden');
    });

    document.getElementById('cert-modal').classList.add('open');
}

function closeCertModal() {
    document.getElementById('cert-modal').classList.remove('open');
}

// Live Website Preview Modal
function openPreview(title, url) {
    const modal = document.getElementById('preview-modal');
    document.getElementById('modal-title').textContent = 'معاينة حية: ' + title;
    document.getElementById('modal-iframe').src = url;
    document.getElementById('modal-external').href = url;
    modal.classList.add('open');
}

function closePreview() {
    document.getElementById('preview-modal').classList.remove('open');
    document.getElementById('modal-iframe').src = '';
}

// Printable CV Modal
function openCvModal() {
    document.getElementById('cv-modal').classList.add('open');
}

function closeCvModal() {
    document.getElementById('cv-modal').classList.remove('open');
}

function printCv() {
    window.print();
}

// Helpers & UI Effects
function escapeAttr(str) {
    return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => links.classList.remove('open'));
    });
}

function setupKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePreview();
            closeCaseModal();
            closeCertModal();
            closeCvModal();
        } else if (activeProject && document.getElementById('case-modal').classList.contains('open')) {
            if (e.key === 'ArrowLeft') stepGallery(1);
            if (e.key === 'ArrowRight') stepGallery(-1);
        }
    });
}

function attachCardTiltVFX() {
    document.querySelectorAll('.vfx-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

function setupCursorAura() {
    const aura = document.getElementById('cursor-aura');
    if (!aura) return;
    document.addEventListener('mousemove', (e) => {
        aura.style.left = e.clientX + 'px';
        aura.style.top = e.clientY + 'px';
    });
}

function setupParticles() {
    const canvas = document.getElementById('vfx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];
    const mouse = { x: null, y: null, radius: 160 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles = [];
        const count = Math.min(80, Math.floor((width * height) / 15500));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                size: Math.random() * 2.1 + 0.8,
                color: Math.random() > 0.5 ? 'rgba(56, 189, 248, 0.7)' : 'rgba(192, 132, 252, 0.7)'
            });
        }
    }

    window.addEventListener('resize', initCanvas);
    initCanvas();

    function renderVFX() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            if (mouse.x !== null) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${0.26 * (1 - dist / mouse.radius)})`;
                    ctx.lineWidth = 1.05;
                    ctx.stroke();
                }
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(129, 140, 248, ${0.15 * (1 - dist / 130)})`;
                    ctx.lineWidth = 0.85;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(renderVFX);
    }
    renderVFX();
}
