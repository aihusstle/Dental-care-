import {
  CLINIC_INFO,
  CLINIC_STATS,
  DENTAL_SERVICES,
  PRICING_TIERS,
  BEFORE_AFTER_CASES,
  SPECIALISTS,
  TESTIMONIALS,
  FAQ_ITEMS,
  type DentalService,
  type PricingTier,
  type BeforeAfterCase,
  type Specialist,
  type TestimonialItem,
  type FaqItem,
} from '@/lib/clinic-data';

export type Locale = 'en' | 'ar';

export const AR_CLINIC_INFO = {
  ...CLINIC_INFO,
  address: '123 شارع العافية، دبي، الإمارات',
  shortAddress: '123 شارع العافية، دبي، الإمارات',
  hours: 'الإثنين – السبت: 9:00 صباحاً – 8:00 مساءً',
  sundayHours: 'الأحد: حسب الموعد المسبق فقط',
};

export const AR_STATS = [
  {id: 'experience', value: '+10', label: 'سنوات خبرة', icon: 'award' as const},
  {id: 'patients', value: '+25K', label: 'مريض سعيد', icon: 'users' as const},
  {id: 'rating', value: '4.9/5', label: 'التقييم العام', icon: 'star' as const},
];

export const AR_SERVICES: DentalService[] = [
  {
    id: 'general',
    title: 'طب الأسنان العام',
    subtitle: 'فحص رقمي دقيق وعناية وقائية لطيفة',
    description:
      'فحوصات رقمية شاملة للفم، تنظيف جير بالموجات فوق الصوتية، وحشوات تجميلية لطيفة تحافظ على صحة أسنانك مدى الحياة.',
    duration: '35–45 دقيقة',
    startingPrice: '$49',
    comfortLevel: 'تخدير موضعي لطيف وأدوات هادئة بدون ألم',
    benefits: [
      'مسح ثلاثي الأبعاد للفم بدون قوالب مزعجة',
      'اكتشاف مبكر للتسوس وحماية المينا',
      'خطة عناية وقائية مخصصة لابتسامتك',
    ],
    icon: 'stethoscope',
  },
  {
    id: 'cosmetic',
    title: 'تجميل الأسنان والفينيرز',
    subtitle: 'عدسات خزفية فائقة الرقة وتصميم الابتسامة',
    description:
      'عدسات بورسلين سويسرية مصنوعة يدوياً بدقة عالية وحشوات تجميلية متناغمة مع ملامح الوجه لإطلالة طبيعية مشرقة.',
    duration: '60 دقيقة',
    startingPrice: '$199',
    comfortLevel: 'تحضير مجهري يحافظ على مينا الأسنان',
    benefits: [
      'معاينة رقمية للابتسامة قبل بدء العلاج',
      'بورسلين سويسري مقاوم للتصبغات',
      'درجة لون طبيعية متناسقة مع أسنانك',
    ],
    icon: 'sparkles',
  },
  {
    id: 'orthodontics',
    title: 'تقويم الأسنان',
    subtitle: 'محاذاة دقيقة بالتقويم الشفاف أو الخزفي',
    description:
      'تقويم حديث بقوالب شفافة غير مرئية أو حاصرات خزفية لطيفة لتحريك الأسنان بشكل أسرع وأكثر راحة.',
    duration: '45 دقيقة استشارة',
    startingPrice: '$179',
    comfortLevel: 'تقنية ضغط لطيف لتقليل الانزعاج',
    benefits: [
      'محاكاة ثلاثية الأبعاد للنتيجة المتوقعة',
      'مراجعات أقل مع متابعة رقمية دقيقة',
      'تحسين الإطباق وتناسق الابتسامة',
    ],
    icon: 'smile',
  },
  {
    id: 'implants',
    title: 'زراعة الأسنان',
    subtitle: 'تعويض دائم بالتيتانيوم والزيركون الحيوي',
    description:
      'زراعة موجهة بالكمبيوتر ثلاثي الأبعاد بدون جراحة تقليدية، تمنحك سناً دائماً بمظهر طبيعي وشفاء سريع.',
    duration: '60–90 دقيقة',
    startingPrice: '$349',
    comfortLevel: 'توجيه ثلاثي الأبعاد وتخدير مريح بالكامل',
    benefits: [
      'تخطيط أشعة مقطعية ثلاثية الأبعاد بدقة المليمتر',
      'غرسات سويسرية متوافقة حيوياً',
      'قوة مضغ طبيعية ولثة صحية جميلة',
    ],
    icon: 'shield',
  },
  {
    id: 'whitening',
    title: 'تبييض الأسنان بالليزر',
    subtitle: 'تفتيح طبي بضوء LED حتى 8 درجات',
    description:
      'تبييض طبي آمن على المينا مدعوم بسيروم معادن مهدئ لمنع الحساسية ومنحك ابتسامة ناصعة في جلسة واحدة.',
    duration: '45 دقيقة',
    startingPrice: '$119',
    comfortLevel: 'حماية كاملة من الحساسية بمعادن الهيدروكسي أباتيت',
    benefits: [
      'تفتيح ملحوظ من 6 إلى 8 درجات في جلسة واحدة',
      'إضاءة باردة بدون حرارة أو تهيج للثة',
      'سيروم عناية منزلي للحفاظ على البياض',
    ],
    icon: 'sun',
  },
];

export const AR_PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'العناية الأساسية',
    price: '$49',
    unit: '/ زيارة',
    featured: false,
    serviceId: 'general',
    summary: 'فحص رقمي، أشعة وتنظيف وتلميع لطيف',
    features: [
      'مسح فموي ثلاثي الأبعاد',
      'إزالة الجير بالموجات الصوتية',
      'تلميع المينا وخطة علاجية',
    ],
  },
  {
    id: 'braces',
    name: 'تقويم الأسنان',
    price: '$179',
    unit: '/ شهرياً',
    featured: true,
    badge: 'الأكثر طلباً',
    serviceId: 'orthodontics',
    summary: 'خطة تقويم رقمية ومتابعة شهرية متخصصة',
    features: [
      'محاكاة ثلاثية الأبعاد للابتسامة',
      'خيارات شفافة أو خزفية',
      'متابعة شهرية مع الأخصائي',
    ],
  },
  {
    id: 'cosmetic',
    name: 'تجميل الابتسامة',
    price: '$199',
    unit: '/ سن',
    featured: false,
    serviceId: 'cosmetic',
    summary: 'تصميم الابتسامة، الحشوات التجميلية والفينيرز',
    features: [
      'تصميم الابتسامة الرقمي',
      'اختبار لون البورسلين السويسري',
      'نموذج تجريبي قبل التركيب',
    ],
  },
  {
    id: 'whitening',
    name: 'تبييض LED',
    price: '$119',
    unit: '/ جلسة',
    featured: false,
    badge: '45 دقيقة',
    serviceId: 'whitening',
    summary: 'تفتيح حتى 8 درجات بدون حساسية للأسنان',
    features: [
      'تفتيح ضوئي لطيف وآمن',
      'جل معدني مانع للحساسية',
      'سيروم عناية بعد الجلسة',
    ],
  },
  {
    id: 'implants',
    name: 'زراعة الأسنان',
    price: '$349',
    unit: '/ غرسة',
    featured: false,
    serviceId: 'implants',
    summary: 'زراعة دقيقة ثلاثية الأبعاد بغرسات سويسرية',
    features: [
      'تخطيط ثلاثي الأبعاد للعظم',
      'غرسة سويسرية متوافقة حيوياً',
      'إجراء لطيف وتعافي سريع',
    ],
  },
];

export const AR_SPECIALISTS: Specialist[] = [
  {
    id: 'sarah',
    name: 'د. سارة ميتشل',
    role: 'طبيبة أسنان عامة',
    serviceId: 'general',
    experience: '11 سنة خبرة',
    education: 'دكتوراه جراحة الفم، جامعة مانشستر',
    languages: 'العربية، الإنجليزية',
    bio: 'متخصصة في التشخيص الوقائي والعلاج الترميمي اللطيف في عيادة سمايل أورا بأسلوب هادئ ومريح للمرضى.',
    imagePath: 'sarah',
  },
  {
    id: 'david',
    name: 'د. ديفيد طومسون',
    role: 'أخصائي تقويم',
    serviceId: 'orthodontics',
    experience: '14 سنة خبرة',
    education: 'ماجستير تقويم الأسنان، كينجز كوليدج لندن',
    languages: 'الإنجليزية، الفرنسية',
    bio: 'خبير في التقويم الشفاف الرقمي والتقويم الخزفي الدقيق لتنسيق الأسنان وتوازن إطباق الفكين.',
    imagePath: 'david',
  },
  {
    id: 'emma',
    name: 'د. إيما ويلسون',
    role: 'أخصائية تجميل الأسنان',
    serviceId: 'cosmetic',
    experience: '9 سنوات خبرة',
    education: 'دكتوراه طب الأسنان التجميلي، جنيف',
    languages: 'الإنجليزية، الألمانية',
    bio: 'تصمم ابتسامات الفينيرز السويسرية الطبيعية باستخدام محاكاة تصميم الابتسامة ثلاثي الأبعاد.',
    imagePath: 'emma',
  },
  {
    id: 'james',
    name: 'د. جيمس كلارك',
    role: 'أخصائي زراعة الأسنان',
    serviceId: 'implants',
    experience: '13 سنة خبرة',
    education: 'زمالة زراعة الأسنان، زيورخ',
    languages: 'الإنجليزية، الإسبانية',
    bio: 'يجري زراعة الأسنان الموجهة بالكمبيوتر ثلاثي الأبعاد بدقة مليمترية وبدون شقوق جراحية كبيرة.',
    imagePath: 'james',
  },
];

export const AR_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah-m',
    author: 'سارة م.',
    treatment: 'فينيرز البورسلين',
    serviceId: 'cosmetic',
    quote: '«أفضل عيادة أسنان زرتها! طاقم محترف للغاية والنتيجة أبهرتني من اليوم الأول.»',
    rating: 5,
    photoKey: 'sarah',
  },
  {
    id: 'layla-k',
    author: 'ليلى ك.',
    treatment: 'تقويم شفاف',
    serviceId: 'orthodontics',
    quote: '«بدون أي ألم، عيادة راقية ونظيفة جداً، وانتهى تقويم أسناني قبل الموعد المتوقع بشهرين.»',
    rating: 5,
    photoKey: 'layla',
  },
  {
    id: 'omar-h',
    author: 'عمر ح.',
    treatment: 'تبييض الأسنان',
    serviceId: 'whitening',
    quote: '«خرجت خلال 45 دقيقة بابتسامة ناصعة البياض وبدون أي حساسية بعد الجلسة.»',
    rating: 5,
    photoKey: 'omar',
  },
];

export const AR_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'safe',
    question: 'هل العلاجات آمنة تماماً؟',
    answer:
      'نعم. جميع الإجراءات تتبع أعلى معايير التعقيم السويسرية وتستخدم مواد طبية معتمدة دولياً وأشعة رقمية منخفضة الإشعاع.',
    featured: true,
  },
  {
    id: 'duration',
    question: 'كم تدوم نتائج التجميل والتبييض؟',
    answer:
      'تدوم عدسات الفينيرز والزراعة أكثر من 15 عاماً مع العناية اليومية، بينما يحافظ تبييض LED الطبي على إشراقته من 12 إلى 24 شهراً.',
    featured: true,
  },
  {
    id: 'recovery',
    question: 'ما هي مدة التعافي بعد الزيارة؟',
    answer:
      'معظم جلسات التبييض والتنظيف والتجميل لا تحتاج فترة نقاهة ويمكنك الأكل والعودة لعملك في نفس اليوم، والزراعة تستقر خلال 48 ساعة.',
    featured: true,
  },
  {
    id: 'painless',
    question: 'هل تتوفر خيارات علاج بدون ألم؟',
    answer:
      'بالتأكيد. نستخدم جل تخدير سطحي وتخديراً لطيفاً دافئاً مع تقنيات مهدئة تجعل الزيارة مريحة وخالية من التوتر.',
    featured: false,
  },
  {
    id: 'preview',
    question: 'هل يمكنني رؤية شكل ابتسامتي قبل البدء؟',
    answer:
      'نعم، كل خطة تجميل أو تقويم تشمل مسحاً ثلاثي الأبعاد يعرض لك النتيجة النهائية لابتسامتك قبل بدء أي خطوة.',
    featured: false,
  },
  {
    id: 'plans',
    question: 'هل تتوفر خطط تقسيط مريحة؟',
    answer:
      'نعم. يمكن تقسيم باقات التقويم وتصميم الابتسامة إلى دفعات شهرية ميسرة بدون فوائد مباشرة في الاستقبال.',
    featured: false,
  },
];

export const AR_BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-01',
    caseNumber: '01',
    serviceId: 'general',
    serviceLabel: 'طب الأسنان العام',
    title: 'إزالة تسوس الضرس وحشوة بيضاء',
    duration: '40 دقيقة',
    beforeNote: 'تسوس عميق داكن في سطح الضرس',
    afterNote: 'تنظيف كامل وحشوة تجميلية مطابقة للون السن',
    beforePhotoKey: 'beforeDecayedMolar',
    afterPhotoKey: 'afterCleanMolar',
  },
  {
    id: 'case-02',
    caseNumber: '02',
    serviceId: 'general',
    serviceLabel: 'طب الأسنان العام',
    title: 'إزالة الجير والتصبغات بالموجات الصوتية',
    duration: '35 دقيقة',
    beforeNote: 'تراكم جير كثيف واصفرار عند اللثة',
    afterNote: 'مينا نقي ناصع ولثة وردية صحية',
    beforePhotoKey: 'beforeTartarSame',
    afterPhotoKey: 'afterBrightSmile',
  },
  {
    id: 'case-03',
    caseNumber: '03',
    serviceId: 'cosmetic',
    serviceLabel: 'تجميل الأسنان',
    title: 'إصلاح كسر السن الأمامي بالحشو التجميلي',
    duration: 'زيارة واحدة',
    beforeNote: 'كسر واضح في طرف القاطع الأمامي العلوي',
    afterNote: 'ترميم تجميلي غير مرئي يعيد شكل السن الطبيعي',
    beforePhotoKey: 'beforeChippedSame',
    afterPhotoKey: 'afterPerfectArch',
  },
  {
    id: 'case-04',
    caseNumber: '04',
    serviceId: 'cosmetic',
    serviceLabel: 'تجميل الأسنان',
    title: 'تجميل الابتسامة بفينيرز البورسلين',
    duration: 'زيارتان',
    beforeNote: 'تصبغات وتشققات وعدم تناسق في الأسنان الأمامية',
    afterNote: 'ابتسامة هوليوود طبيعية بفينيرز البورسلين السويسري',
    beforePhotoKey: 'beforeVeneersSmile',
    afterPhotoKey: 'afterVeneers',
  },
  {
    id: 'case-05',
    caseNumber: '05',
    serviceId: 'orthodontics',
    serviceLabel: 'تقويم الأسنان',
    title: 'تعديل ازدحام الأسنان بالتقويم الشفاف',
    duration: '6 أشهر',
    beforeNote: 'تراكب واعوجاج في الأسنان الأمامية والجانبية',
    afterNote: 'اصطفاف متناسق ومستقيم عبر القوالب الشفافة',
    beforePhotoKey: 'beforeBracesCrowding',
    afterPhotoKey: 'afterVeneers',
  },
  {
    id: 'case-06',
    caseNumber: '06',
    serviceId: 'orthodontics',
    serviceLabel: 'تقويم الأسنان',
    title: 'إغلاق الفراغات بين الأسنان بالتقويم',
    duration: '8 أشهر',
    beforeNote: 'فراغات واضحة بين الأسنان الأمامية الأربعة',
    afterNote: 'فراغات مغلقة تماماً وإطباق متماثل',
    beforePhotoKey: 'beforeOrthoSpacing',
    afterPhotoKey: 'afterImplantCrown',
  },
  {
    id: 'case-07',
    caseNumber: '07',
    serviceId: 'implants',
    serviceLabel: 'زراعة الأسنان',
    title: 'زراعة سن مفقود وتاج زيركون طبيعي',
    duration: 'زراعة موجهة',
    beforeNote: 'فراغ ظاهر نتيجة فقدان القاطع الجانبي',
    afterNote: 'غرسة تيتانيوم دائمة مع تاج سيراميك طبيعي',
    beforePhotoKey: 'beforeMissingTooth',
    afterPhotoKey: 'afterImplantCrown',
  },
  {
    id: 'case-08',
    caseNumber: '08',
    serviceId: 'implants',
    serviceLabel: 'زراعة الأسنان',
    title: 'تركيب تاج سيراميك للضرس المتضرر',
    duration: 'زيارتان',
    beforeNote: 'ضرس متشقق بشدة مع حشوة معدنية داكنة',
    afterNote: 'تاج سيراميك سويسري أبيض بقوة السن الطبيعي',
    beforePhotoKey: 'beforeFracturedMolar',
    afterPhotoKey: 'afterCleanMolar',
  },
  {
    id: 'case-09',
    caseNumber: '09',
    serviceId: 'whitening',
    serviceLabel: 'تبييض الأسنان',
    title: 'تبييض عميق بضوء LED حتى 8 درجات',
    duration: '45 دقيقة',
    beforeNote: 'اصفرار عميق وتصبغات شاي على الفكين',
    afterNote: 'بياض طبيعي ناصع بدون أي حساسية',
    beforePhotoKey: 'beforeYellowSame',
    afterPhotoKey: 'afterBrightSmile',
  },
  {
    id: 'case-10',
    caseNumber: '10',
    serviceId: 'whitening',
    serviceLabel: 'تبييض الأسنان',
    title: 'إزالة بقع القهوة وتفتيح المينا',
    duration: 'جلسة واحدة',
    beforeNote: 'بقع بنية سطحية وبهتان في لون الأسنان',
    afterNote: 'لمعان متجانس وحماية معدنية لمينا الأسنان',
    beforePhotoKey: 'beforeDullStains',
    afterPhotoKey: 'afterImplantCrown',
  },
];

export const GALLERY_TEXT: Record<
  Locale,
  Record<string, {title: string; tag: string}>
> = {
  en: {
    'gal-1': {title: 'Luxury Travertine Lounge', tag: 'Clinic Reception'},
    'gal-2': {title: '3D Digital Smile Consultation', tag: 'Diagnostics'},
    'gal-3': {title: 'VIP Sunlit Treatment Suite', tag: 'Private Suite'},
    'gal-4': {title: 'Handcrafted Swiss Veneers', tag: 'Aesthetic Studio'},
    'gal-5': {title: 'Confident Natural Smiles', tag: 'Client Moments'},
    'gal-6': {title: 'Panoramic Clinical Bay', tag: 'Clinic Interior'},
    'gal-7': {title: '3D Intraoral Optical Scanner', tag: 'Precision Tech'},
    'gal-8': {title: 'Invisible Clear Aligners', tag: 'Orthodontics'},
    'gal-9': {title: 'Cool-Spectrum LED Brightening', tag: 'Whitening Suite'},
    'gal-10': {title: 'Swiss Zirconia & Titanium Care', tag: 'Implantology'},
  },
  ar: {
    'gal-1': {title: 'صالة الاستقبال الفاخرة', tag: 'استقبال العيادة'},
    'gal-2': {title: 'استشارة الابتسامة ثلاثية الأبعاد', tag: 'التشخيص الرقمي'},
    'gal-3': {title: 'جناح العلاج VIP المضيء', tag: 'جناح خاص'},
    'gal-4': {title: 'عدسات البورسلين السويسرية', tag: 'مختبر التجميل'},
    'gal-5': {title: 'ابتسامات طبيعية واثقة', tag: 'لحظات المرضى'},
    'gal-6': {title: 'غرفة العناية البانورامية', tag: 'تصميم العيادة'},
    'gal-7': {title: 'ماسح الفم الضوئي ثلاثي الأبعاد', tag: 'تقنية دقيقة'},
    'gal-8': {title: 'قوالب التقويم الشفاف', tag: 'تقويم الأسنان'},
    'gal-9': {title: 'جناح التبييض الضوئي LED', tag: 'وحدة التبييض'},
    'gal-10': {title: 'غرسات التيتانيوم والزيركون', tag: 'زراعة الأسنان'},
  },
};

export function getClinicData(lang: Locale) {
  if (lang === 'ar') {
    return {
      info: AR_CLINIC_INFO,
      stats: AR_STATS,
      services: AR_SERVICES,
      pricing: AR_PRICING_TIERS,
      beforeAfter: AR_BEFORE_AFTER_CASES,
      specialists: AR_SPECIALISTS,
      testimonials: AR_TESTIMONIALS,
      faq: AR_FAQ_ITEMS,
    };
  }
  return {
    info: CLINIC_INFO,
    stats: CLINIC_STATS,
    services: DENTAL_SERVICES,
    pricing: PRICING_TIERS,
    beforeAfter: BEFORE_AFTER_CASES,
    specialists: SPECIALISTS,
    testimonials: TESTIMONIALS,
    faq: FAQ_ITEMS,
  };
}
