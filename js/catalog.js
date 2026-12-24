/* ==========================================================================
   1. CONFIGURATION
   ========================================================================== */
const CONFIG = {
  whatsappNumber: "201000218460",
  companyEmail: "info@rawafed-alkhaleej.com",
  web3formsKey: ""
};

let currentLang = localStorage.getItem("lang") || "en";
let componentsLoaded = false;

/* ==========================================================================
   2. BILINGUAL TRANSLATIONS (EN / AR)
   ========================================================================== */
const uiText = {
  en: {
// Catalog & Product Details
    catalogTitle: "Our Products",
    searchPlaceholder: "Search 300+ products...",
    allCategories: "All Categories",
    categoryAriaLabel: "Product category",
    viewSpecs: "View Specifications",
    backToCatalog: "Back to Products",
    requestQuote: "Request a Quote",
    prevPage: "Previous",
    nextPage: "Next",
    showingResults: "Showing {start}–{end} of {total} products",
    noProductsFound: "No products match your search.",





    // Page Titles
    titleHome: "Home | Rawafed Al-Khaleej — Urban & Construction Solutions",
    titleProducts: "Products Catalog | Rawafed Al-Khaleej",
    titleProduct: "Product Details | Rawafed Al-Khaleej",
    titleContact: "Contact Us | Rawafed Al-Khaleej",
    titleCompanyProfile: "Company Profile | Rawafed Al-Khaleej",
    titleCareers: "Careers | Rawafed Al-Khaleej",
    titleFAQ: "FAQ | Rawafed Al-Khaleej",
    titlePrivacyPolicy: "Privacy Policy | Rawafed Al-Khaleej",
    titleTerms: "Terms & Conditions | Rawafed Al-Khaleej",

    // Navigation & Footer
    navBrandTagline: "MARKETING SOLUTIONS",
    footerBrandTagline: "INDUSTRIAL SOLUTIONS",
    brandSmall: "PROJECT CONSULTATIONS & SUPPLIES",
    home: "Home",
    tour: "Our Sectors",
    products: "Products ▾",
    allProducts: "All Products",
    catContainers: "Containers",
    catDustbins: "Dustbins",
    catBarrels: "Barrels",
    catPetrochemicals: "Chemicals",
    about: "About Us",
    contact: "Contact Us",
    getCall: "Get A Call",
    menuAriaLabel: "Toggle navigation menu",
    langBtn: "العربية",
    footerAbout: "Delivering high-value municipal, petrochemical, and construction supply solutions in partnership with leading certified factories across the Gulf and Northeast Africa.",
    colCompany: "COMPANY",
    colImportant: "IMPORTANT LINKS",
    profileLink: "Company Profile (PDF)",
    faqLink: "FAQ",
    careersLink: "Careers",
    socialFacebook: "Facebook",
    socialLinkedIn: "LinkedIn",
    socialYouTube: "YouTube",
    joinTitle: "Join Us",
    joinDesc: "Subscribe to our newsletter with your email for catalog updates.",
    sendBtn: "Send",
    copyright: "All rights reserved © 2026",

    // Home Page
    heroBadge: "Certified Partner for Leading Global Factories (ISO 9001)",
    heroTitle: "Integrated Solutions for Urban & Construction Projects",
    heroDesc: "We market and supply over 300 specialized products in municipal cleaning equipment, construction petrochemicals, and raw building materials, in partnership with major factories across the Gulf and Northeast Africa.",
    exploreBtn: "Explore Our Products",
    contactHeroBtn: "Get in Touch",
    quickContactTitle: "Request a Quote or Free Consultation",
    statProducts: "Specialized Products",
    statYears: "Years of Experience (Since 2014)",
    statQuality: "International Standards Compliance",
    statSupport: "Continuous Support & Free Consultations",
    aboutBadge: "WHY RAWAFED AL-KHALEEJ?",
    aboutTitle: "Connecting Leading Manufacturers with Urban Development Projects",
    aboutDesc1: "Since our launch in 2014, we have worked hand in hand with elite, internationally certified factories to deliver high-value solutions serving city secretariats, municipalities, and ministries of housing and transportation.",
    aboutDesc2: "Whether you need essential municipal cleaning equipment or specialized petrochemicals and building materials for residential and civil projects, our team ensures seamless supply and comprehensive technical consultations.",
    browseCatalogBtn: "Browse Full Catalog",
    catSectionTitle: "Our Core Sectors",
    catSectionSub: "Explore our specialized supply and marketing lines",
    cat1Title: "Municipal Cleaning Equipment",
    cat1Desc: "Integrated solutions to maintain the cleanliness of neighborhoods and public facilities to the highest standards.",
    cat2Title: "Specialized Petrochemicals",
    cat2Desc: "High-performance petrochemical materials engineered for the construction sector and infrastructure development.",
    cat3Title: "Raw Building Materials",
    cat3Desc: "Reliable, standard-compliant primary building supplies for major residential and civil engineering projects.",
    viewCategoryBtn: "View Category",
    bannerTitle: "Your Trusted Partner for Urban & Construction Solutions",
    bannerDesc: "Backing city secretariats, municipalities, ministries, and major contractors with certified equipment, specialized petrochemicals, and free technical consultations since 2014.",

    // Catalog & Product Details
    catalogTitle: "Our Products",
    searchPlaceholder: "Search 300+ products...",
    allCategories: "All Categories",
    categoryAriaLabel: "Product category",
    viewSpecs: "View Specifications",
    backToCatalog: "Back to Products",
    requestQuote: "Request a Quote",

    // Contact Page & Forms
    countryBahrain: "Bahrain",
    countrySaudi: "Saudi Arabia",
    countryEgypt: "Egypt",
    countryUSA: "United States",
    dept4Title: "International & North America Desk",
    dept4Desc: "For global factory partnerships, export inquiries, and international supply coordination.",
    contactBadge: "DIRECT CHANNELS",
    contactPageTitle: "Contact Our Sales & Technical Teams",
    contactPageSub: "Reach out directly via WhatsApp or official email for tenders, quotations, and technical consultations.",
    whatsappLabel: "WhatsApp:",
    emailLabel: "Email:",
    contactEmailLink: "Email us",
    dept1Badge: "MUNICIPAL & GOVERNMENT TENDERS",
    dept1Title: "Government & Municipalities Desk",
    dept1Desc: "For city secretariats (Amanat), municipalities, and ministry supply inquiries.",
    dept2Badge: "CONSTRUCTION & PETROCHEMICALS",
    dept2Title: "Contractors & Projects Sales",
    dept2Desc: "For construction petrochemicals, raw building materials, and bulk project orders.",
    dept3Badge: "TECHNICAL & FACTORY PARTNERSHIPS",
    dept3Title: "Technical Support & Consultations",
    dept3Desc: "For technical datasheets, ISO certifications, and regional logistics coordination.",
    contactFormTitle: "Send Us a Message",
    contactFormDesc: "Share your contact details and inquiry; we will prepare a message for WhatsApp.",
    formNamePlaceholder: "Full Name / Entity or Company",
    formEmailPlaceholder: "Email Address",
    formPhonePlaceholder: "Phone / WhatsApp Number",
    formMessagePlaceholder: "Tell us which products or quantities you need...",
    sendViaWhatsApp: "Send via WhatsApp",
    sendViaEmail: "Send via Email",
    whatsappNameLabel: "Name",
    whatsappEmailLabel: "Email",
    whatsappPhoneLabel: "Phone",
    whatsappMessageLabel: "Message",
    whatsappDefaultMessage: "I would like to request a quote or consultation.",
    whatsappDraftReady: "Your WhatsApp message is ready in a new tab.",
    productInquiryMessage: "Hello, I am interested in {product}.\nName: [Your name]\nPhone: [Your phone]\nPlease send me details and a quotation.",
    contactEmailSubject: "Website inquiry",
    contactSubmitSuccess: "Thank you. Your message has been sent.",
    contactSubmitError: "We could not send your message. Please try WhatsApp or email instead.",
    emailDraftOpened: "Your email app is opening with your message.",
    newsletterEmailSubject: "Newsletter subscription",
    newsletterEmailBody: "Please add this address to the Rawafed Al-Khaleej newsletter:",
    newsletterEmailOpened: "Your email app is opening with your subscription request.",

    // Company Profile Page
    profileBadge: "CORPORATE OVERVIEW",
    profileTitle: "Company Profile",
    profileSub: "Rawafed Al-Khaleej Marketing Solutions — Connecting Certified Factories with Major Urban & Infrastructure Projects Since 2014.",
    printProfileBtn: "Download / Print PDF",
    profWhoTitle: "Who We Are",
    profWhoDesc1: "Founded in 2014, Rawafed Al-Khaleej Marketing Solutions operates as a strategic marketing, technical consultation, and supply partner representing internationally certified factories across the Gulf and Northeast Africa.",
    profWhoDesc2: "We bridge the gap between global manufacturing excellence and large-scale public and private development—serving city secretariats (Amanat), municipalities, ministries of housing and transportation, and tier-one contractors with over 300 specialized industrial products.",
    profVisionTitle: "Vision & Mission",
    profVisionItem: "Our Vision: To be the premier regional supply and engineering partner driving modern urban infrastructure, sustainable municipal operations, and high-durability construction across the Gulf and Northeast Africa.",
    profMissionItem: "Our Mission: Delivering ISO-certified equipment and materials on schedule, backed by transparent technical submittals, competitive factory-direct pricing, and continuous field support.",
    profSectorsTitle: "Core Operational Sectors",
    profSec1: "Municipal Cleaning Equipment: Heavy-duty street sweepers, waste compaction systems, containers, and municipal fleet solutions built for high-efficiency city maintenance.",
    profSec2: "Construction Petrochemicals: Specialized concrete admixtures, waterproofing membranes, industrial flooring systems, and protective coatings engineered for harsh climates.",
    profSec3: "Raw Building Materials: High-grade structural inputs and foundational construction supplies meeting strict international engineering codes.",
    profWhyTitle: "Why Government Entities & Contractors Choose Us",
    profWhy1: "12+ Years of Regional Track Record: Proven execution in public tenders and ministry-level supply contracts since 2014.",
    profWhy2: "Accredited Manufacturing Partners: Every product line is backed by ISO 9001 quality management, lab test certificates, and full technical datasheets.",
    profWhy3: "End-to-End Logistics & After-Sales Support: From bill-of-quantities (BOQ) technical consultations to customs clearance, site delivery, and spare parts supply.",

    // FAQ Page
    faqBadge: "HELP & SUPPORT",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Quick answers regarding tenders, quotations, technical certifications, and regional delivery.",
    faqQ1: "1. Which regions and entities does Rawafed Al-Khaleej supply?",
    faqA1: "Since 2014, we have partnered with certified global factories to supply city secretariats (Amanat), municipalities, ministries of housing and transportation, and major contractors across the Gulf and Northeast Africa.",
    faqQ2: "2. How can we request an official quotation or tender submittal?",
    faqA2: "You can browse our Products Catalog, select the required items, and click 'Request a Quote'—or submit your project bill of quantities (BOQ) directly through the Contact form on our Home Page for a free technical consultation.",
    faqQ3: "3. Do your products come with ISO certifications and technical datasheets?",
    faqA3: "Yes. All municipal cleaning equipment, construction petrochemicals, and raw building materials are sourced from internationally accredited manufacturers and include full technical datasheets, lab test reports, and compliance certificates upon request.",
    faqQ4: "4. Can you supply custom specifications or large-volume project orders?",
    faqA4: "Yes. Because we work directly with manufacturing lines, we coordinate custom formulations, specialized equipment configurations, and scheduled bulk deliveries tailored to your project timeline.",
    faqQ5: "5. Do you provide after-sales support and spare parts for municipal machinery?",
    faqA5: "Yes. For municipal cleaning machinery and heavy equipment, we provide ongoing technical support, operator training coordination, and genuine spare parts availability through our partner factories.",

    // Careers Page
    careersBadge: "JOIN OUR TEAM",
    careersTitle: "Careers at Rawafed Al-Khaleej",
    careersSub: "Build your career connecting global industrial manufacturers with major infrastructure projects across the Gulf & Northeast Africa.",
    whyJoinTitle: "Why Work With Us?",
    whyJoinDesc: "Since 2014, Rawafed Al-Khaleej has grown through engineering expertise, trusted factory partnerships, and dedicated field execution. We look for driven professionals in technical sales, tender management, and supply chain logistics.",
    openRolesTitle: "Current Openings",
    openRolesSub: "Explore open roles or send us your CV for future opportunities",
    jobTypeFull: "Full-Time • Gulf / Regional",
    jobTypeHybrid: "Full-Time • Operations",
    job1Title: "B2B Technical Sales Engineer",
    job1Desc: "Manage relationships with city secretariats, municipalities, and contractors for construction petrochemicals and raw building materials.",
    job2Title: "Municipal Equipment Specialist",
    job2Desc: "Prepare technical submittals, product demonstrations, and tender proposals for municipal cleaning machinery and fleet solutions.",
    job3Title: "Supply Chain & Logistics Coordinator",
    job3Desc: "Coordinate factory shipments, customs clearance, and delivery schedules between partner manufacturers and project sites.",
    applyNowBtn: "Apply Now",
    applyFormTitle: "Submit Your Application",
    applyFormDesc: "Fill out the form below and attach your CV link (Google Drive / LinkedIn) or send your resume directly to our HR email.",
    selectPosition: "Select Position",
    generalApplication: "General Application",
    cvLinkPlaceholder: "Link to CV / LinkedIn Profile (Optional)",
    careerSummaryPlaceholder: "Brief summary of your experience...",
    submitAppBtn: "Submit Application",
    careerEmailSubject: "Career application",
    applicationEmailOpened: "Your email app is opening with your application details.",

    // Legal Pages (Terms & Privacy)
    termsTitle: "Terms & Conditions",
    termsUpdated: "Effective Date: November 2026",
    termsIntro: "Welcome to Rawafed Al-Khaleej Marketing Solutions. By accessing our website, browsing our product catalog, or submitting quotation inquiries, you agree to comply with the following Terms and Conditions.",
    termSec1Title: "1. Scope of Services & Product Catalog",
    termSec1Desc: "Rawafed Al-Khaleej acts as an authorized marketing and supply partner connecting accredited factories across the Gulf and Northeast Africa with city secretariats, municipalities, ministries, and contractors. All product descriptions and technical specifications listed online are for general reference and subject to official datasheet verification.",
    termSec2Title: "2. Quotations & Commercial Orders",
    termSec2Item1: "Submitting an online inquiry or 'Request a Quote' form does not constitute a binding supply contract until a formal commercial quotation is issued and signed by both parties.",
    termSec2Item2: "Prices, minimum order quantities (MOQ), and delivery schedules depend on raw material availability, manufacturing lead times, and destination requirements.",
    termSec2Item3: "Official technical submittals and compliance certificates are provided upon formal tender or purchase order requests.",
    termSec3Title: "3. Intellectual Property",
    termSec3Desc: "All website content, including the Rawafed Al-Khaleej brand name, logos, catalog layouts, text, and graphics, is the exclusive property of Rawafed Al-Khaleej Marketing Solutions or its partner manufacturers and may not be reproduced without written permission.",
    termSec4Title: "4. Limitation of Liability",
    termSec4Desc: "While we strive to keep all technical data and catalog specifications accurate and up to date, Rawafed Al-Khaleej is not liable for indirect or consequential damages arising from reliance on preliminary web specifications without formal engineering consultation.",
    termSec5Title: "5. Amendments & Governing Law",
    termSec5Desc: "We reserve the right to update these Terms and Conditions at any time without prior notice. Commercial agreements and website usage are governed by applicable commercial laws and regulations in the jurisdictions where we operate.",
    legalBadge: "LEGAL & COMPLIANCE",
    privacyTitle: "Privacy Policy",
    privacyUpdated: "Last Updated: November 2026",
    privacyIntro: "At Rawafed Al-Khaleej Marketing Solutions, we respect the privacy of our corporate, municipal, and government partners. This Privacy Policy explains how we collect, use, and protect information submitted through our website.",
    privSec1Title: "1. Information We Collect",
    privSec1Desc: "When you request a quotation, submit a technical consultation form, or subscribe to our catalog updates, we may collect your full name, entity or company name, official email address, phone or WhatsApp number, and project specifications.",
    privSec2Title: "2. How We Use Your Information",
    privSec2Item1: "Preparing accurate price quotations, technical datasheets, and supply proposals for your projects.",
    privSec2Item2: "Coordinating logistics, deliveries, and technical consultations with our partner factories.",
    privSec2Item3: "Sending updates regarding new municipal cleaning equipment, construction petrochemicals, and raw building materials when subscribed.",
    privSec3Title: "3. Data Sharing & Confidentiality",
    privSec3Desc: "We do not sell, rent, or trade your contact or project data to third parties. Information is shared strictly with our authorized manufacturing partners and logistics teams solely to fulfill your quotation or supply requests.",
    privSec4Title: "4. Data Security & Retention",
    privSec4Desc: "We implement administrative and technical safeguards to protect your business inquiries from unauthorized access. Inquiry records are retained only as long as necessary to support ongoing tenders, supply agreements, and legal obligations.",
    privSec5Title: "5. Your Rights & Contact",
    privSec5Desc: "You may request access to, correction of, or deletion of your contact details from our records at any time by reaching out via our Contact Us section or official email."
  },

  ar: {
// Catalog & Product Details
    catalogTitle: "منتجاتنا",
    searchPlaceholder: "ابحث في أكثر من 300 منتج...",
    allCategories: "جميع الفئات",
    categoryAriaLabel: "فئة المنتج",
    viewSpecs: "عرض المواصفات",
    backToCatalog: "العودة إلى المنتجات",
    requestQuote: "اطلب عرض سعر",
    prevPage: "السابق",
    nextPage: "التالي",
    showingResults: "عرض {start}–{end} من أصل {total} منتج",
    noProductsFound: "لا توجد منتجات مطابقة لبحثك.",





    // Page Titles
    titleHome: "الرئيسية | روافد الخليج — حلول المدن والإنشاءات",
    titleProducts: "كتالوج المنتجات | روافد الخليج",
    titleProduct: "تفاصيل المنتج | روافد الخليج",
    titleContact: "تواصل معنا | روافد الخليج",
    titleCompanyProfile: "الملف التعريفي للشركة | روافد الخليج",
    titleCareers: "الوظائف | روافد الخليج",
    titleFAQ: "الأسئلة الشائعة | روافد الخليج",
    titlePrivacyPolicy: "سياسة الخصوصية | روافد الخليج",
    titleTerms: "الشروط والأحكام | روافد الخليج",

    // Navigation & Footer
    navBrandTagline: "الحلول التسويقية",
    footerBrandTagline: "الحلول الصناعية",
    brandSmall: "استشارات وتوريدات المشاريع",
    home: "الرئيسية",
    tour: "قطاعاتنا",
    products: "المنتجات ▾",
    allProducts: "جميع المنتجات",
    catContainers: "الحاويات",
    catDustbins: "حاويات النفايات",
    catBarrels: "البراميل",
    catPetrochemicals: "الكيماويات",
    about: "من نحن",
    contact: "تواصل معنا",
    getCall: "اطلب مكالمة",
    menuAriaLabel: "فتح أو إغلاق قائمة التنقل",
    langBtn: "English",
    footerAbout: "نقدم حلول تسويق وتوريد متكاملة لمعدات نظافة المدن والبتروكيماويات ومواد البناء بالشراكة مع كبرى المصانع المعتمدة في الخليج وشمال شرق إفريقيا.",
    colCompany: "الشركة",
    colImportant: "روابط هامة",
    profileLink: "الملف التعريفي للشركة (PDF)",
    faqLink: "الأسئلة الشائعة",
    careersLink: "الوظائف",
    socialFacebook: "فيسبوك",
    socialLinkedIn: "لينكدإن",
    socialYouTube: "يوتيوب",
    joinTitle: "انضم إلينا",
    joinDesc: "اشترك في نشرتنا البريدية ليصلك كل جديد عن الكتالوج.",
    sendBtn: "إرسال",
    copyright: "جميع الحقوق محفوظة © 2026",

    // Home Page
    heroBadge: "شريك معتمد لأكبر المصانع العالمية (ISO 9001)",
    heroTitle: "حلول متكاملة لمشاريع المدن والإنشاءات",
    heroDesc: "نسوّق ونورّد أكثر من 300 منتجاً متخصصاً في معدات نظافة المدن، البتروكيماويات الإنشائية، ومواد البناء الأولية، بالشراكة مع كبرى المصانع في الخليج وشمال شرق إفريقيا.",
    exploreBtn: "استكشف منتجاتنا",
    contactHeroBtn: "تواصل معنا",
    quickContactTitle: "اطلب عرض سعر أو استشارة مجانية",
    statProducts: "منتج متخصص",
    statYears: "سنة من الخبرة (منذ 2014)",
    statQuality: "مطابقة للمواصفات العالمية",
    statSupport: "دعم واستشارات مجانية",
    aboutBadge: "لماذا روافد الخليج؟",
    aboutTitle: "نربط كبرى المصانع بمشاريع التنمية العمرانية",
    aboutDesc1: "منذ انطلاقتنا عام 2014، عملنا يداً بيد مع نخبة من المصانع المعتمدة وفق أعلى المواصفات العالمية لتوفير حلول ذات قيمة عالية تخدم أمانات المدن، البلديات، ووزارات الإسكان والمواصلات.",
    aboutDesc2: "سواء كنت تبحث عن تجهيزات النظافة الأساسية للمدن أو المواد البتروكيماوية ومواد البناء للمشاريع السكنية والمدنية، يضمن لك فريقنا سهولة التوريد والاستشارات الفنية المتكاملة.",
    browseCatalogBtn: "تصفح الكتالوج الكامل",
    catSectionTitle: "مجالات تخصصنا الرئيسية",
    catSectionSub: "استكشف خطوط التوريد والتسويق المتخصصة لدينا",
    cat1Title: "معدات ومنتجات نظافة المدن",
    cat1Desc: "حلول متكاملة للحفاظ على نظافة الأحياء والمرافق العامة وفق أحدث المعايير العالمية.",
    cat2Title: "المواد البتروكيماوية المتخصصة",
    cat2Desc: "منتجات بتروكيماوية عالية الأداء مخصصة لقطاع الإنشاءات وتطوير البنية التحتية.",
    cat3Title: "مواد البناء الأولية",
    cat3Desc: "توريدات موثوقة ومطابقة للمواصفات للمشاريع السكنية والمدنية الكبرى.",
    viewCategoryBtn: "عرض القسم",
    bannerTitle: "شريكك الموثوق لحلول المدن والإنشاءات",
    bannerDesc: "ندعم أمانات المدن، البلديات، الوزارات، وشركات المقاولات الكبرى بأحدث المعدات والبتروكيماويات المتخصصة والاستشارات الفنية المجانية منذ عام 2014.",

    // Catalog & Product Details
    catalogTitle: "منتجاتنا",
    searchPlaceholder: "ابحث في أكثر من 300 منتج...",
    allCategories: "جميع الفئات",
    categoryAriaLabel: "فئة المنتج",
    viewSpecs: "عرض المواصفات",
    backToCatalog: "العودة إلى المنتجات",
    requestQuote: "اطلب عرض سعر",

    // Contact Page & Forms
    countryBahrain: "البحرين",
    countrySaudi: "السعودية",
    countryEgypt: "مصر",
    countryUSA: "الولايات المتحدة",
    dept4Title: "مكتب العلاقات الدولية وأمريكا الشمالية",
    dept4Desc: "لشراكات المصانع العالمية، واستفسارات التصدير، وتنسيق التوريد الدولي.",
    contactBadge: "قنوات التواصل المباشر",
    contactPageTitle: "تواصل مع فرق المبيعات والدعم الفني",
    contactPageSub: "تواصل معنا مباشرة عبر الواتساب أو البريد الإلكتروني الرسمي للمناقصات وعروض الأسعار والاستشارات الفنية.",
    whatsappLabel: "واتساب:",
    emailLabel: "البريد الإلكتروني:",
    contactEmailLink: "راسلنا عبر البريد الإلكتروني",
    dept1Badge: "المناقصات الحكومية والبلديات",
    dept1Title: "قسم الأمانات والجهات الحكومية",
    dept1Desc: "لاستفسارات الأمانات والبلديات ووزارات الإسكان والنقل وتوريد معدات النظافة.",
    dept2Badge: "المقاولون والبتروكيماويات",
    dept2Title: "مبيعات المشاريع وشركات المقاولات",
    dept2Desc: "لطلبات البتروكيماويات الإنشائية ومواد البناء الخام وتوريدات المشاريع الكبرى.",
    dept3Badge: "الدعم الفني وشراكات المصانع",
    dept3Title: "الاستشارات الفنية واللوجستيات",
    dept3Desc: "لطلب النشرات الفنية وشهادات الجودة ISO وتنسيق الشحن والتوريد الإقليمي.",
    contactFormTitle: "أرسل لنا رسالة",
    contactFormDesc: "أدخل بيانات التواصل واستفسارك، وسنجهز رسالة لإرسالها عبر واتساب.",
    formNamePlaceholder: "الاسم الكامل / الجهة أو الشركة",
    formEmailPlaceholder: "البريد الإلكتروني",
    formPhonePlaceholder: "رقم الهاتف / واتساب",
    formMessagePlaceholder: "أخبرنا بالمنتجات أو الكميات المطلوبة...",
    sendViaWhatsApp: "إرسال عبر واتساب",
    sendViaEmail: "إرسال عبر البريد الإلكتروني",
    whatsappNameLabel: "الاسم",
    whatsappEmailLabel: "البريد الإلكتروني",
    whatsappPhoneLabel: "الهاتف",
    whatsappMessageLabel: "الرسالة",
    whatsappDefaultMessage: "أرغب في طلب عرض سعر أو استشارة.",
    whatsappDraftReady: "رسالة واتساب جاهزة في علامة تبويب جديدة.",
    productInquiryMessage: "مرحباً، أنا مهتم بـ {product}.\nالاسم: [اسمك]\nالهاتف: [رقم هاتفك]\nيرجى إرسال التفاصيل وعرض السعر.",
    contactEmailSubject: "استفسار من الموقع",
    contactSubmitSuccess: "شكراً لكم. تم إرسال رسالتكم.",
    contactSubmitError: "تعذر إرسال الرسالة. يرجى المحاولة عبر واتساب أو البريد الإلكتروني.",
    emailDraftOpened: "جارٍ فتح تطبيق البريد الإلكتروني مع رسالتك.",
    newsletterEmailSubject: "الاشتراك في النشرة البريدية",
    newsletterEmailBody: "يرجى إضافة هذا العنوان إلى النشرة البريدية لروافد الخليج:",
    newsletterEmailOpened: "جارٍ فتح تطبيق البريد الإلكتروني مع طلب الاشتراك.",

    // Company Profile Page
    profileBadge: "نبذة عن الشركة",
    profileTitle: "الملف التعريفي للشركة",
    profileSub: "روافد الخليج للحلول التسويقية — نربط المصانع المعتمدة بمشاريع البنية التحتية والتطوير الحضري الكبرى منذ عام 2014.",
    printProfileBtn: "تحميل / طباعة PDF",
    profWhoTitle: "من نحن",
    profWhoDesc1: "تأسست روافد الخليج للحلول التسويقية عام 2014 كشريك استراتيجي للتسويق والاستشارات الفنية والتوريد، حيث نمثل نخبة من المصانع المعتمدة دولياً في الخليج وشمال شرق أفريقيا.",
    profWhoDesc2: "نعمل كحلقة وصل موثوقة بين كبرى خطوط الإنتاج العالمية ومشاريع التنمية الحكومية والخاصة—ونخدم الأمانات والبلديات ووزارات الإسكان والنقل وكبار المقاولين بأكثر من 300 منتجاً صناعياً متخصصاً.",
    profVisionTitle: "الرؤية والرسالة",
    profVisionItem: "رؤيتنا: أن نكون الشريك الإقليمي الأول للتوريد والحلول الهندسية الداعمة للبنية التحتية الحديثة والخدمات البلدية المستدامة في الخليج وشمال شرق أفريقيا.",
    profMissionItem: "رسالتنا: توريد معدات ومواد معتمدة بشهادات الجودة العالمية في المواعيد المحددة، مدعومة باعتمادات فنية واضحة وأسعار تنافسية مباشرة من المصانع ودعم ميداني مستمر.",
    profSectorsTitle: "قطاعات العمل الأساسية",
    profSec1: "معدات النظافة البلدية: المكانس الآلية الثقيلة، أنظمة كبس ونقل النفايات، الحاويات، وحلول الأساطيل البلدية المصممة لرفع كفاءة نظافة المدن.",
    profSec2: "البتروكيماويات الإنشائية: إضافات الخرسانة المتخصصة، أنظمة العزل المائي، الأرضيات الصناعية، والطلاءات الواقية المصممة لتحمل الظروف المناخية القاسية.",
    profSec3: "مواد البناء الخام: مدخلات إنشائية عالية الجودة ومواد بناء أساسية مطابقة لأدق الأكواد الهندسية الدولية.",
    profWhyTitle: "لماذا تختارنا الجهات الحكومية وكبار المقاولين؟",
    profWhy1: "خبرة إقليمية تتجاوز 12 عاماً: سجل حافل في تنفيذ المناقصات الحكومية وعقود التوريد للوزارات والأمانات منذ عام 2014.",
    profWhy2: "شركاء تصنيع معتمدون: جميع خطوط المنتجات مدعومة بشهادات الجودة ISO 9001 وتقارير الفحص المخبري والنشرات الفنية الكاملة.",
    profWhy3: "إمداد متكامل ودعم ما بعد البيع: بدءاً من الاستشارات الفنية ودراسة جداول الكميات (BOQ) وحتى التخليص الجمركي والتوريد للموقع وتوفير قطع الغيار.",

    // FAQ Page
    faqBadge: "المساعدة والدعم",
    faqTitle: "الأسئلة الشائعة",
    faqSub: "إجابات سريعة حول المناقصات وعروض الأسعار والشهادات الفنية والتوريد الإقليمي.",
    faqQ1: "1. ما هي المناطق والجهات التي تقوم روافد الخليج بالتوريد إليها؟",
    faqA1: "منذ عام 2014، نتعاون مع مصانع عالمية معتمدة لتوريد احتياجات الأمانات والبلديات ووزارات الإسكان والنقل وكبرى شركات المقاولات في الخليج وشمال شرق أفريقيا.",
    faqQ2: "2. كيف يمكننا طلب عرض سعر رسمي أو ملف اعتماد فني لمناقصة؟",
    faqA2: "يمكنكم تصفح كتالوج المنتجات واختيار الأصناف المطلوبة والضغط على 'اطلب عرض سعر'، أو إرسال جدول الكميات الخاص بمشروعكم مباشرة عبر نموذج التواصل في الصفحة الرئيسية للحصول على استشارة فنية مجانية.",
    faqQ3: "3. هل تأتي المنتجات مرفقة بشهادات ISO ونشرات المواصفات الفنية؟",
    faqA3: "نعم، جميع معدات النظافة البلدية والبتروكيماويات الإنشائية ومواد البناء الخام مصدرها مصانع معتمدة دولياً، وتتوفر معها النشرات الفنية الكاملة وتقارير الاختبارات المعملية وشهادات المطابقة عند الطلب.",
    faqQ4: "4. هل يمكنكم توفير مواصفات خاصة أو توريدات بكميات كبيرة للمشاريع الكبرى؟",
    faqA4: "نعم، بفضل شراكتنا المباشرة مع خطوط الإنتاج، نقوم بتنسيق التركيبات الخاصة وتجهيزات المعدات وجداول التوريد المجمعة بما يتناسب مع الجدول الزمني لمشروعكم.",
    faqQ5: "5. هل توفرون خدمات ما بعد البيع وقطع الغيار لمعدات النظافة البلدية؟",
    faqA5: "نعم، بالنسبة لمعدات وآليات النظافة البلدية، نوفر الدعم الفني المستمر وتنسيق تدريب المشغلين وتوفير قطع الغيار الأصلية بالتعاون مع المصانع الشريكة.",

    // Careers Page
    careersBadge: "انضم إلى فريقنا",
    careersTitle: "الوظائف في روافد الخليج",
    careersSub: "ابنِ مسيرتك المهنية في ربط المصانع العالمية الرائدة بمشاريع البنية التحتية الكبرى في الخليج وشمال شرق أفريقيا.",
    whyJoinTitle: "لماذا تعمل معنا؟",
    whyJoinDesc: "منذ عام 2014، نمت روافد الخليج بفضل الخبرة الهندسية والشراكات الموثوقة مع المصانع والتنفيذ الميداني المتقن. نبحث دائماً عن الكفاءات الطموحة في المبيعات الفنية وإدارة المناقصات وسلاسل الإمداد.",
    openRolesTitle: "الوظائف المتاحة حالياً",
    openRolesSub: "تصفح الشواغر المتاحة أو أرسل سيرتك الذاتية للفرص المستقبلية",
    jobTypeFull: "دوام كامل • الخليج / إقليمي",
    jobTypeHybrid: "دوام كامل • العمليات",
    job1Title: "مهندس مبيعات فنية (B2B)",
    job1Desc: "إدارة العلاقات مع الأمانات والبلديات والمقاولين في قطاعات البتروكيماويات الإنشائية ومواد البناء الخام.",
    job2Title: "أخصائي معدات نظافة بلدية",
    job2Desc: "إعداد العروض الفنية والمواصفات والمناقصات الخاصة بآليات ومعدات النظافة البلدية وحلول الأساطيل.",
    job3Title: "منسق سلاسل إمداد ولوجستيات",
    job3Desc: "تنسيق شحنات المصانع والتخليص الجمركي وجداول التسليم بين المصانع الشريكة ومواقع المشاريع.",
    applyNowBtn: "قدّم الآن",
    applyFormTitle: "أرسل طلب التوظيف",
    applyFormDesc: "املأ النموذج أدناه وأرفق رابط سيرتك الذاتية (Google Drive أو LinkedIn) وسيتواصل معك فريق الموارد البشرية.",
    selectPosition: "اختر الوظيفة",
    generalApplication: "طلب عام",
    cvLinkPlaceholder: "رابط السيرة الذاتية أو الموقع المهني (اختياري)",
    careerSummaryPlaceholder: "ملخص موجز عن خبراتك...",
    submitAppBtn: "إرسال الطلب",
    careerEmailSubject: "طلب توظيف",
    applicationEmailOpened: "جارٍ فتح تطبيق البريد الإلكتروني مع تفاصيل طلب التوظيف.",

    // Legal Pages (Terms & Privacy)
    termsTitle: "الشروط والأحكام",
    termsUpdated: "تاريخ السريان: نوفمبر 2026",
    termsIntro: "مرحباً بكم في روافد الخليج للحلول التسويقية. بدخولكم إلى موقعنا الإلكتروني أو تصفح كتالوج المنتجات أو إرسال طلبات عروض الأسعار، فإنكم توافقون على الالتزام بالشروط والأحكام التالية.",
    termSec1Title: "1. نطاق الخدمات وكتالوج المنتجات",
    termSec1Desc: "تعمل روافد الخليج كشريك تسويق وتوريد معتمد يربط المصانع الرائدة في الخليج وشمال شرق أفريقيا بالأمانات والبلديات والوزارات والمقاولين. جميع أوصاف المنتجات والمواصفات الفنية المعروضة على الموقع هي لأغراض الاسترشاد العام وتخضع للتحقق عبر النشرات الفنية الرسمية.",
    termSec2Title: "2. عروض الأسعار والطلبات التجارية",
    termSec2Item1: "إرسال استفسار إلكتروني أو نموذج 'طلب عرض سعر' لا يُعد عقد توريد ملزماً إلا بعد إصدار عرض سعر تجاري رسمي واعتماده من الطرفين.",
    termSec2Item2: "تعتمد الأسعار والحد الأدنى لكميات الطلب (MOQ) وجداول التسليم على توفر المواد الخام ومدة التصنيع ومتطلبات موقع التسليم.",
    termSec2Item3: "يتم تقديم الاعتمادات الفنية الرسمية وشهادات المطابقة عند طلبات المناقصات أو أوامر الشراء الرسمية.",
    termSec3Title: "3. الملكية الفكرية",
    termSec3Desc: "جميع محتويات الموقع، بما في ذلك اسم العلامة التجارية روافد الخليج والشعارات وتصميمات الكتالوج والنصوص والرسومات، هي ملكية حصرية لروافد الخليج للحلول التسويقية أو المصانع الشريكة لها، ولا يجوز نسخها دون إذن كتابي مسبق.",
    termSec4Title: "4. حدود المسؤولية",
    termSec4Desc: "على الرغم من حرصنا على دقة وتحديث جميع البيانات الفنية ومواصفات الكتالوج، لا تتحمل روافد الخليج أي مسؤولية عن الأضرار غير المباشرة الناتجة عن الاعتماد على المواصفات الأولية بالموقع دون استشارة هندسية رسمية.",
    termSec5Title: "5. التعديلات والقانون الحاكم",
    termSec5Desc: "نحتفظ بالحق في تحديث هذه الشروط والأحكام في أي وقت دون إشعار مسبق. تخضع الاتفاقيات التجارية واستخدام الموقع للأنظمة واللوائح التجارية المعمول بها في نطاق عملنا.",
    legalBadge: "الشؤون القانونية والامتثال",
    privacyTitle: "سياسة الخصوصية",
    privacyUpdated: "آخر تحديث: نوفمبر 2026",
    privacyIntro: "في روافد الخليج للحلول التسويقية، نحترم خصوصية شركائنا من الشركات والأمانات والبلديات والجهات الحكومية. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية المعلومات المقدمة عبر موقعنا الإلكتروني.",
    privSec1Title: "1. المعلومات التي نجمعها",
    privSec1Desc: "عند طلب عرض سعر أو إرسال نموذج استشارة فنية أو الاشتراك في تحديثات الكتالوج، قد نجمع الاسم الكامل، اسم الجهة أو الشركة، البريد الإلكتروني الرسمي، رقم الهاتف أو الواتساب، ومواصفات المشروع.",
    privSec2Title: "2. كيف نستخدم معلوماتكم",
    privSec2Item1: "إعداد عروض أسعار دقيقة، ونشرات مواصفات فنية، ومقترحات توريد لمشاريعكم.",
    privSec2Item2: "تنسيق الخدمات اللوجستية والتسليم والاستشارات الفنية مع المصانع الشريكة لنا.",
    privSec2Item3: "إرسال تحديثات حول معدات النظافة البلدية والبتروكيماويات الإنشائية ومواد البناء الخام عند الاشتراك.",
    privSec3Title: "3. مشاركة البيانات والسرية",
    privSec3Desc: "نحن لا نبيع أو نؤجر أو نتاجر ببيانات التواصل أو بيانات مشاريعكم مع أي أطراف خارجية. تتم مشاركة المعلومات حصرياً مع شركائنا المعتمدين من المصانع وفرق الإمداد لتنفيذ طلباتكم.",
    privSec4Title: "4. أمن البيانات والاحتفاظ بها",
    privSec4Desc: "نطبق إجراءات حماية إدارية وتقنية لحماية استفساراتكم التجارية من الوصول غير المصرح به، ونحتفظ بالسجلات فقط للمدة اللازمة لدعم المناقصات وعقود التوريد الجارية.",
    privSec5Title: "5. حقوقكم والتواصل معنا",
    privSec5Desc: "يمكنكم طلب الاطلاع على بيانات التواصل الخاصة بكم أو تصحيحها أو حذفها من سجلاتنا في أي وقت عبر التواصل معنا من خلال الموقع أو البريد الإلكتروني الرسمي."
  }
};

/* ==========================================================================
   3. COMPONENTS & LANGUAGE SWITCHING
   ========================================================================== */
async function loadComponents() {
  if (componentsLoaded) return;
  const navBox = document.getElementById("navbar-placeholder");
  const footerBox = document.getElementById("footer-placeholder");

  if (navBox && !navBox.innerHTML.trim()) {
    const navRes = await fetch("components/navbar.html", { cache: "no-cache" });
    navBox.innerHTML = await navRes.text();
  }
  if (footerBox && !footerBox.innerHTML.trim()) {
    const footerRes = await fetch("components/footer.html", { cache: "no-cache" });
    footerBox.innerHTML = await footerRes.text();
  }
  componentsLoaded = true;
}

function applyLanguage() {
  const t = uiText[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) el.placeholder = t[key];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (t[key]) el.setAttribute("aria-label", t[key]);
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = t.langBtn;
}

/* ==========================================================================
   4. FORMS, WHATSAPP & EMAIL HELPERS
   ========================================================================== */
function getFormValues(form) {
  const values = {};
  new FormData(form).forEach((value, key) => {
    values[key] = String(value).trim();
  });
  return values;
}

function formatWhatsAppMessage(values) {
  const t = uiText[currentLang];
  const lines = [];
  if (values.name) lines.push(`${t.whatsappNameLabel}: ${values.name}`);
  if (values.phone) lines.push(`${t.whatsappPhoneLabel}: ${values.phone}`);
  lines.push(`${t.whatsappMessageLabel}: ${values.message || t.whatsappDefaultMessage}`);
  if (values.email) lines.push(`${t.whatsappEmailLabel}: ${values.email}`);
  return lines.join("\n");
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getMailtoUrl(subject, body) {
  return `mailto:${CONFIG.companyEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function setFormStatus(statusEl, message, isError = false) {
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.classList.toggle("is-error", isError);
  statusEl.hidden = false;
}

function initFormHandlers() {
  const t = uiText[currentLang];

  // Home Page Quick Contact Form
  const quickForm = document.getElementById("quickContactForm");
  if (quickForm) {
    quickForm.onsubmit = event => {
      event.preventDefault();
      window.open(getWhatsAppUrl(formatWhatsAppMessage(getFormValues(quickForm))), "_blank", "noopener,noreferrer");
      setFormStatus(document.getElementById("quickContactStatus"), t.whatsappDraftReady);
    };
  }

  // Contact Page Main Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const submitBtn = document.getElementById("contactSubmit");
    const whatsappBtn = document.getElementById("contactWhatsAppFallback");
    const emailBtn = document.getElementById("contactEmailFallback");
    const status = document.getElementById("contactFormStatus");

    if (submitBtn) submitBtn.textContent = CONFIG.web3formsKey ? t.sendBtn : t.sendViaWhatsApp;
    if (whatsappBtn) whatsappBtn.hidden = !CONFIG.web3formsKey;

    contactForm.onsubmit = async event => {
      event.preventDefault();
      const values = getFormValues(contactForm);

      if (!CONFIG.web3formsKey) {
        window.open(getWhatsAppUrl(formatWhatsAppMessage(values)), "_blank", "noopener,noreferrer");
        setFormStatus(status, t.whatsappDraftReady);
        return;
      }

      const payload = new FormData(contactForm);
      payload.set("access_key", CONFIG.web3formsKey);
      try {
        const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: payload });
        const result = await response.json();
        if (!response.ok || !result.success) {
          setFormStatus(status, t.contactSubmitError, true);
          return;
        }
        setFormStatus(status, t.contactSubmitSuccess);
        contactForm.reset();
      } catch {
        setFormStatus(status, t.contactSubmitError, true);
      }
    };

    if (whatsappBtn) {
      whatsappBtn.onclick = () => {
        if (!contactForm.reportValidity()) return;
        window.open(getWhatsAppUrl(formatWhatsAppMessage(getFormValues(contactForm))), "_blank", "noopener,noreferrer");
        setFormStatus(status, t.whatsappDraftReady);
      };
    }

    if (emailBtn) {
      emailBtn.onclick = () => {
        if (!contactForm.reportValidity()) return;
        window.location.href = getMailtoUrl(t.contactEmailSubject, formatWhatsAppMessage(getFormValues(contactForm)));
        setFormStatus(status, t.emailDraftOpened);
      };
    }
  }

  // Careers Page Form
  const careerForm = document.getElementById("careerForm");
  if (careerForm) {
    careerForm.onsubmit = event => {
      event.preventDefault();
      const values = getFormValues(careerForm);
      const position = careerForm.elements.namedItem("position").selectedOptions[0].textContent;
      const body = [
        `${t.whatsappNameLabel}: ${values.name}`,
        `${t.whatsappEmailLabel}: ${values.email}`,
        `${t.whatsappPhoneLabel}: ${values.phone}`,
        `${t.selectPosition}: ${position}`,
        `${t.cvLinkPlaceholder}: ${values.cv || "-"}`,
        `${t.whatsappMessageLabel}: ${values.message || "-"}`
      ].join("\n");
      setFormStatus(document.getElementById("careerFormStatus"), t.applicationEmailOpened);
      window.location.href = getMailtoUrl(`${t.careerEmailSubject}: ${position}`, body);
    };
  }

  // Footer Newsletter Form
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.onsubmit = event => {
      event.preventDefault();
      const values = getFormValues(newsletterForm);
      setFormStatus(document.getElementById("newsletterStatus"), t.newsletterEmailOpened);
      window.location.href = getMailtoUrl(t.newsletterEmailSubject, `${t.newsletterEmailBody}\n${values.email}`);
    };
  }
}

/* ==========================================================================
5. CATALOG (WITH PAGINATION) & SINGLE PRODUCT (WITH IMAGE SLIDER)
   ========================================================================== */
let cachedProducts = null;

function injectCatalogEnhancementsCSS() {
  if (document.getElementById("catalog-enhancements-css")) return;
  const style = document.createElement("style");
  style.id = "catalog-enhancements-css";
  style.textContent = `
    .catalog-meta {
      margin: 0.75rem 0 1.25rem;
      color: #64748b;
      font-size: 0.95rem;
    }
    .pagination-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 0.45rem;
      margin: 2.5rem 0 1rem;
    }
    .page-btn {
      min-width: 40px;
      height: 40px;
      padding: 0 0.85rem;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .page-btn:hover:not(:disabled) {
      border-color: #b91c1c;
      color: #b91c1c;
    }
    .page-btn.active {
      background: #b91c1c;
      border-color: #b91c1c;
      color: #ffffff;
    }
    .page-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .page-ellipsis {
      padding: 0 0.35rem;
      color: #64748b;
      font-weight: 600;
    }
    .product-gallery {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .gallery-stage {
      position: relative;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 320px;
    }
    .gallery-stage img {
      width: 100%;
      max-height: 460px;
      object-fit: contain;
      display: block;
      transition: opacity 0.2s ease;
    }
    .gallery-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: rgba(15, 23, 42, 0.72);
      color: #ffffff;
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease;
      z-index: 2;
    }
    .gallery-nav:hover {
      background: #b91c1c;
    }
    .gallery-nav.prev { left: 12px; }
    .gallery-nav.next { right: 12px; }
    [dir="rtl"] .gallery-nav.prev { left: auto; right: 12px; }
    [dir="rtl"] .gallery-nav.next { right: auto; left: 12px; }
    .gallery-counter {
      position: absolute;
      bottom: 10px;
      right: 12px;
      background: rgba(15, 23, 42, 0.72);
      color: #ffffff;
      font-size: 0.8rem;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
    }
    [dir="rtl"] .gallery-counter {
      right: auto;
      left: 12px;
    }
    .gallery-thumbs {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
      padding-bottom: 0.25rem;
    }
    .gallery-thumb {
      width: 68px;
      height: 68px;
      flex: 0 0 68px;
      border-radius: 8px;
      border: 2px solid #e2e8f0;
      background: #ffffff;
      padding: 3px;
      cursor: pointer;
      object-fit: cover;
      opacity: 0.7;
      transition: all 0.2s ease;
    }
    .gallery-thumb:hover,
    .gallery-thumb.active {
      border-color: #b91c1c;
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
}

function renderCatalog(products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  injectCatalogEnhancementsCSS();
  const t = uiText[currentLang];
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const ITEMS_PER_PAGE = 16;
  let currentPage = 1;

  // Create or reuse results counter and pagination container
  let metaBar = document.getElementById("catalogMeta");
  if (!metaBar) {
    metaBar = document.createElement("div");
    metaBar.id = "catalogMeta";
    metaBar.className = "catalog-meta";
    grid.parentNode.insertBefore(metaBar, grid);
  }

  let paginationBar = document.getElementById("paginationBar");
  if (!paginationBar) {
    paginationBar = document.createElement("div");
    paginationBar.id = "paginationBar";
    paginationBar.className = "pagination-bar";
    grid.parentNode.insertBefore(paginationBar, grid.nextSibling);
  }

  // Populate category dropdown
  categoryFilter.innerHTML = `<option value="all">${t.allCategories}</option>`;
  const categories = [...new Set(products.map(p => p[currentLang].category))];
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });

 // Pre-select category if passed via URL (e.g. products.html?category=Containers)
  const urlCategory = new URLSearchParams(window.location.search).get("category");
  let isChemicalsGroup = false;

  if (urlCategory) {
    const key = urlCategory.toLowerCase();
    if (key === "petrochemicals" || key === "chemicals") {
      isChemicalsGroup = true;
    } else {
      const matchedProduct = products.find(
        p => p.en.category.toLowerCase() === key || p.ar.category === urlCategory
      );
      if (matchedProduct) {
        categoryFilter.value = matchedProduct[currentLang].category;
      }
    }
  }


  const getPageNumbers = (totalPages, page) => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [1];
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  const renderPagination = (totalItems, totalPages) => {
    if (totalPages <= 1) {
      paginationBar.innerHTML = "";
      return;
    }

    const pageItems = getPageNumbers(totalPages, currentPage);
    paginationBar.innerHTML = `
      <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>
        ${t.prevPage}
      </button>
      ${pageItems.map(item =>
        item === "..."
          ? `<span class="page-ellipsis">…</span>`
          : `<button type="button" class="page-btn ${item === currentPage ? "active" : ""}" data-page="${item}">${item}</button>`
      ).join("")}
      <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>
        ${t.nextPage}
      </button>
    `;

    paginationBar.querySelectorAll("button[data-page]").forEach(btn => {
      btn.onclick = () => {
        const target = Number(btn.dataset.page);
        if (target >= 1 && target <= totalPages && target !== currentPage) {
          currentPage = target;
          updateView(true);
        }
      };
    });
  };

const updateView = (shouldScroll = false) => {
    const term = searchInput.value.toLowerCase().trim();
    const selectedCat = categoryFilter.value;

    const filtered = products.filter(p => {
      const data = p[currentLang];
      const matchesTerm =
        !term ||
        data.name.toLowerCase().includes(term) ||
        data.summary.toLowerCase().includes(term) ||
        p.en.name.toLowerCase().includes(term);

      const municipalCats = ["Containers", "Dustbins", "Barrels"];
      const matchesCat =
        selectedCat !== "all"
          ? data.category === selectedCat
          : isChemicalsGroup
            ? !municipalCats.includes(p.en.category)
            : true;

      return matchesTerm && matchesCat;
    });



    const totalItems = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    if (totalItems === 0) {
      metaBar.textContent = "";
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#64748b;padding:2rem 0;">${t.noProductsFound}</p>`;
      paginationBar.innerHTML = "";
      return;
    }

    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageSlice = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    metaBar.textContent = t.showingResults
      .replace("{start}", startIdx + 1)
      .replace("{end}", startIdx + pageSlice.length)
      .replace("{total}", totalItems);

    grid.innerHTML = pageSlice.map(p => {
      const data = p[currentLang];
      return `
        <div class="card">
          <img src="${p.image}" alt="${data.name}" loading="lazy" decoding="async">
          <div class="card-body">
            <span class="badge">${data.category}</span>
            <h3>${data.name}</h3>
            <p>${data.summary}</p>
            <a href="product.html?id=${p.id}" class="btn">${t.viewSpecs}</a>
          </div>
        </div>
      `;
    }).join("");

    renderPagination(totalItems, totalPages);

    if (shouldScroll) {
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  searchInput.oninput = () => {
    currentPage = 1;
    updateView(false);
  };
  categoryFilter.onchange = () => {
    currentPage = 1;
    updateView(false);
  };

  updateView(false);
}

function renderProductDetail(products) {
  const detailContainer = document.getElementById("productDetail");
  if (!detailContainer) return;

  injectCatalogEnhancementsCSS();
  const t = uiText[currentLang];
  const id = new URLSearchParams(window.location.search).get("id");
  const product = products.find(p => p.id === id) || products[0];
  const data = product[currentLang];
  // Update SEO title, meta description, and canonical URL for each product
  const brandName = currentLang === "ar" ? "روافد الخليج" : "Rawafed Al-Khaleej";
  document.title = `${data.name} | ${brandName}`;

  const rawDesc = data.summary
    ? `${data.name} — ${data.summary}`
    : `${data.name} (${data.category}) | ${brandName}`;
  const cleanDesc = rawDesc.replace(/\s+/g, " ").trim().slice(0, 155);

  const metaDesc =
    document.getElementById("meta-description") ||
    document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", cleanDesc);

  const canonical =
    document.getElementById("canonical-url") ||
    document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute(
      "href",
      `https://rawafed-alkhaleej.com/product?id=${encodeURIComponent(product.id)}`
    );
  }

  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image];
  const hasMultiple = images.length > 1;

  const inquiryMessage = t.productInquiryMessage.replace("{product}", data.name);
  const inquiryUrl = getWhatsAppUrl(inquiryMessage);

  const specRows = Object.entries(data.specs || {})
    .map(([key, val]) => `<tr><th>${key}</th><td>${val}</td></tr>`)
    .join("");

  detailContainer.innerHTML = `
    <a href="products.html" class="back-btn">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14M13 5l7 7-7 7"/>
      </svg>
      <span>${t.backToCatalog}</span>
    </a>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;align-items:start;">
      <div class="product-gallery">
        <div class="gallery-stage" id="galleryStage">
          ${hasMultiple ? `<button type="button" class="gallery-nav prev" id="galleryPrev" aria-label="Previous image">&#10094;</button>` : ""}
          <img id="galleryMainImg" src="${images[0]}" alt="${data.name}">
          ${hasMultiple ? `<button type="button" class="gallery-nav next" id="galleryNext" aria-label="Next image">&#10095;</button>` : ""}
          ${hasMultiple ? `<span class="gallery-counter" id="galleryCounter">1 / ${images.length}</span>` : ""}
        </div>
        ${hasMultiple ? `
          <div class="gallery-thumbs" id="galleryThumbs">
            ${images.map((src, idx) => `
              <img src="${src}" alt="${data.name} ${idx + 1}" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-index="${idx}" loading="lazy">
            `).join("")}
          </div>
        ` : ""}
      </div>

      <div>
        <span class="badge">${data.category}</span>
        <h1>${data.name}</h1>
        <p style="margin:1rem 0;color:#475569;">${data.summary}</p>
        ${specRows ? `<table class="spec-table">${specRows}</table>` : ""}
        <a href="${inquiryUrl}" target="_blank" rel="noopener noreferrer" class="btn">${t.requestQuote}</a>
      </div>
    </div>
  `;

  if (hasMultiple) {
    let activeIdx = 0;
    const mainImg = document.getElementById("galleryMainImg");
    const counter = document.getElementById("galleryCounter");
    const thumbs = detailContainer.querySelectorAll(".gallery-thumb");
    const stage = document.getElementById("galleryStage");

    const showImage = idx => {
      activeIdx = (idx + images.length) % images.length;
      mainImg.src = images[activeIdx];
      if (counter) counter.textContent = `${activeIdx + 1} / ${images.length}`;
      thumbs.forEach((thumb, i) => {
        thumb.classList.toggle("active", i === activeIdx);
      });
    };

    document.getElementById("galleryPrev").onclick = () => showImage(activeIdx - 1);
    document.getElementById("galleryNext").onclick = () => showImage(activeIdx + 1);
    thumbs.forEach(thumb => {
      thumb.onclick = () => showImage(Number(thumb.dataset.index));
    });

    // Touch swipe support on mobile
    let touchStartX = 0;
    stage.addEventListener("touchstart", e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener("touchend", e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        const isRTL = document.documentElement.dir === "rtl";
        const moveNext = isRTL ? diff > 0 : diff < 0;
        showImage(moveNext ? activeIdx + 1 : activeIdx - 1);
      }
    }, { passive: true });
  }
}

/* ==========================================================================
6. PAGE INITIALIZATION
   ========================================================================== */
async function initPage() {
  await loadComponents();
  applyLanguage();
  initFormHandlers();

  // Mobile Hamburger Menu
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (menuToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.onclick = () => {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    };

    navMenu.querySelectorAll("a").forEach(link => {
      link.onclick = closeMenu;
    });
  }

  // Language Switcher
  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.onclick = () => {
      if (menuToggle && navMenu) {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
      currentLang = currentLang === "en" ? "ar" : "en";
      localStorage.setItem("lang", currentLang);
      initPage();
    };
  }

  // Load Product Catalog only when needed (cached after first fetch)
  if (document.getElementById("productGrid") || document.getElementById("productDetail")) {
    if (!cachedProducts) {
      const response = await fetch("data/products.json");
      cachedProducts = await response.json();
    }
    renderCatalog(cachedProducts);
    renderProductDetail(cachedProducts);
  }
}

initPage();