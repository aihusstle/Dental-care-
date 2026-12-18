'use client';

import React, {useState, useEffect} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {
  X,
  Check,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Phone,
  Stethoscope,
  Smile,
  SunMedium,
  GraduationCap,
  Languages,
  MapPin,
  Navigation,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  PRICING_TIERS,
  BEFORE_AFTER_CASES,
  CLINIC_INFO,
  WHATSAPP_NUMBER,
  type DentalService,
  type ServiceIconKey,
  type ServicePhotoKey,
  type Specialist,
} from '@/lib/clinic-data';
import {
  AR_CLINIC_INFO,
  AR_SERVICES,
  AR_PRICING_TIERS,
  AR_BEFORE_AFTER_CASES,
  type Locale,
} from '@/lib/clinic-i18n';
import InteractiveClinicMap from '@/components/InteractiveClinicMap';
import clinicSuiteImg from '@/src/assets/images/about_dental_clinic_1797545733030.jpg';
import heroSmileImg from '@/src/assets/images/hero_dental_smile_1797545733331.jpg';
import drSarahImg from '@/src/assets/images/doctor_sarah_mitchell_1797546372012.jpg';
import drDavidImg from '@/src/assets/images/doctor_david_thompson_1797546372710.jpg';
import drEmmaImg from '@/src/assets/images/doctor_emma_wilson_1797546373465.jpg';
import drJamesImg from '@/src/assets/images/doctor_james_clark_1797546372069.jpg';
import srvGeneralImg from '@/src/assets/images/service_general_care_1797547755721.jpg';
import srvCosmeticImg from '@/src/assets/images/service_cosmetic_veneers_1797547755589.jpg';
import srvOrthoImg from '@/src/assets/images/service_ortho_aligners_1797547755619.jpg';
import srvImplantImg from '@/src/assets/images/service_dental_implants_1797547755897.jpg';
import srvWhiteningImg from '@/src/assets/images/service_teeth_whitening_1797547756907.jpg';

const SERVICE_THUMBS: Record<ServicePhotoKey, typeof srvGeneralImg> = {
  general: srvGeneralImg,
  cosmetic: srvCosmeticImg,
  orthodontics: srvOrthoImg,
  implants: srvImplantImg,
  whitening: srvWhiteningImg,
};

const SPECIALIST_IMAGES: Record<string, typeof drSarahImg> = {
  sarah: drSarahImg,
  david: drDavidImg,
  emma: drEmmaImg,
  james: drJamesImg,
};

export function ServiceGlyph({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'stethoscope':
      return <Stethoscope className={className} strokeWidth={1.85} />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.85} />;
    case 'smile':
      return <Smile className={className} strokeWidth={1.85} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.85} />;
    case 'sun':
      return <SunMedium className={className} strokeWidth={1.85} />;
  }
}

export function WhatsAppIcon({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const outerClass =
    size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const phoneClass =
    size === 'lg'
      ? 'w-[12.5px] h-[12.5px]'
      : size === 'sm'
        ? 'w-[7px] h-[7px]'
        : 'w-[9px] h-[9px]';
  const outerStroke = size === 'lg' ? 2.15 : size === 'sm' ? 1.85 : 2;

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 ${outerClass} ${className}`}
    >
      <MessageCircle className="w-full h-full" strokeWidth={outerStroke} />
      <Phone
        className={`${phoneClass} absolute left-1/2 top-1/2 -translate-x-[48%] -translate-y-[52%] fill-current`}
        strokeWidth={1.6}
      />
    </span>
  );
}

/* 1. Mobile Navigation Drawer */
export function NavigationDrawer({
  open,
  lang = 'en',
  onClose,
  onNavigate,
  onBookClick,
}: {
  open: boolean;
  lang?: Locale;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onBookClick: () => void;
}) {
  const isAr = lang === 'ar';
  const info = isAr ? AR_CLINIC_INFO : CLINIC_INFO;
  const navItems = isAr
    ? [
        {id: 'hero', label: 'الرئيسية'},
        {id: 'services', label: 'خدماتنا'},
        {id: 'before-after', label: 'قبل وبعد (10)'},
        {id: 'specialists', label: 'أطباؤنا'},
        {id: 'testimonials', label: 'آراء العملاء'},
        {id: 'about', label: 'عن سمايل أورا'},
        {id: 'gallery', label: 'معرض العيادة (10)'},
        {id: 'pricing', label: 'الأسعار'},
        {id: 'faq', label: 'الأسئلة الشائعة'},
        {id: 'contact', label: 'موقع العيادة'},
      ]
    : [
        {id: 'hero', label: 'Home'},
        {id: 'services', label: 'Our Services'},
        {id: 'before-after', label: 'Before & After (10)'},
        {id: 'specialists', label: 'Specialists'},
        {id: 'testimonials', label: 'Client Reviews'},
        {id: 'about', label: 'About SmileAura'},
        {id: 'gallery', label: 'Clinic Gallery (10)'},
        {id: 'pricing', label: 'Our Pricing'},
        {id: 'faq', label: 'FAQ'},
        {id: 'contact', label: 'Visit Clinic'},
      ];

  return (
    <AnimatePresence>
      {open && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex justify-center">
          <div className="relative w-full sm:max-w-[412px] h-full flex justify-end">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.16}}
              onClick={onClose}
              className="fixed inset-0 bg-[#0D211B]/50"
            />
            <motion.aside
              initial={{x: isAr ? '-100%' : '100%'}}
              animate={{x: 0}}
              exit={{x: isAr ? '-100%' : '100%'}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="relative z-10 w-[82%] max-w-[300px] h-full bg-[#FAFDFC] shadow-2xl border-l border-[#DCECE6] flex flex-col justify-between p-5 overflow-y-auto no-scrollbar"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E6F0EC]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF6F1] border border-[#C6E4D9] flex items-center justify-center text-[#148367]">
                      <Smile className="w-4 h-4" strokeWidth={2.1} />
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-[#142621] leading-none">
                        {isAr ? 'سمايل أورا' : 'SmileAura'}
                      </p>
                      <p className="text-[11px] font-medium text-[#3B504A] mt-1">
                        {isAr ? 'عيادة طب الأسنان' : 'Dental Clinic'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isAr ? 'إغلاق القائمة' : 'Close navigation menu'}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#374B45] hover:bg-[#EAF6F1] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-4 space-y-1">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`w-full min-h-[42px] px-3.5 rounded-xl ${
                        isAr ? 'text-right' : 'text-left'
                      } text-[14px] font-semibold text-[#182B26] hover:bg-[#EDF7F3] hover:text-[#148367] flex items-center justify-between transition-colors`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 text-[#148367]/80 ${
                          isAr ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E6F0EC] mt-4">
                <div className="rounded-2xl bg-[#EFF7F4] border border-[#D4E9E1] p-3.5">
                  <p className="text-[12.5px] font-bold text-[#148367]">
                    {isAr ? 'خدمة العملاء' : 'Clinic Concierge'}
                  </p>
                  <p className="text-[12px] text-[#2F433D] mt-1">
                    {info.hours}
                  </p>
                  <a
                    dir="ltr"
                    href={info.phoneHref}
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#142621] hover:text-[#148367]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#148367]" />
                    <span>{info.phoneDisplay}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookClick();
                  }}
                  className="w-full min-h-[46px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(20,131,103,0.45)] transition-colors"
                >
                  <span>{isAr ? 'احجز موعداً الآن' : 'Book Appointment'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </motion.aside>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 2. Service Detail Bottom Sheet */
export function ServiceDetailSheet({
  service,
  lang = 'en',
  onClose,
  onBookService,
}: {
  service: DentalService | null;
  lang?: Locale;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}) {
  const isAr = lang === 'ar';
  return (
    <AnimatePresence>
      {service && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/50"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6 max-h-[85vh] overflow-y-auto no-scrollbar"
          >
            <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-4" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#EDF7F3] border border-[#CBE3DA] flex items-center justify-center text-[#148367] shrink-0">
                  <ServiceGlyph iconKey={service.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#142621] leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#3B4F49] mt-0.5">
                    {service.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق التفاصيل' : 'Close service details'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45] hover:bg-[#E4F2EC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#2E423C] mt-4">
              {service.description}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3">
                <p className="text-[11.5px] font-semibold text-[#3B4F49]">
                  {isAr ? 'مدة الجلسة' : 'Session Time'}
                </p>
                <p className="text-[15px] font-bold text-[#142621] mt-0.5 tabular-nums">
                  {service.duration}
                </p>
              </div>
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3">
                <p className="text-[11.5px] font-semibold text-[#3B4F49]">
                  {isAr ? 'يبدأ من' : 'Starting From'}
                </p>
                <p dir="ltr" className="text-[15px] font-bold text-[#148367] mt-0.5 tabular-nums inline-block">
                  {service.startingPrice}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-[13px] font-bold text-[#142621]">
                {isAr ? 'ما يشمله العلاج' : "What's Included"}
              </p>
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-2.5 text-[13px] text-[#2B3E38]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#E8F6F0] text-[#148367] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookService(service.id);
              }}
              className="mt-5 w-full min-h-[48px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(20,131,103,0.45)] transition-colors"
            >
              <span>
                {isAr ? `احجز ${service.title}` : `Book ${service.title}`}
              </span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 3. Cinematic Clinic Tour Video Modal */
export function VideoTourModal({
  open,
  lang = 'en',
  onClose,
  onBookClick,
}: {
  open: boolean;
  lang?: Locale;
  onClose: () => void;
  onBookClick: () => void;
}) {
  const isAr = lang === 'ar';
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [chapter, setChapter] = useState(0);

  const chapters = isAr
    ? [
        {
          title: '01. أجنحة علاج فاخرة ومضيئة',
          caption: 'غرف مريحة مصممة لتجربة هادئة وبدون ألم.',
          image: clinicSuiteImg,
        },
        {
          title: '02. عناية تجميلية دقيقة',
          caption: 'تصميم ابتسامة رقمي متناسق مع ملامحك الطبيعية.',
          image: heroSmileImg,
        },
      ]
    : [
        {
          title: '01. Sunlit Luxury Suites',
          caption: 'Serene treatment suites engineered for calm, painless care.',
          image: clinicSuiteImg,
        },
        {
          title: '02. Precision Aesthetic Care',
          caption: 'Digital smile architecture tailored to natural proportions.',
          image: heroSmileImg,
        },
      ];

  useEffect(() => {
    if (!open || !playing) return;
    const timer = setInterval(() => {
      setChapter((prev) => (prev + 1) % chapters.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [open, playing, chapters.length]);

  return (
    <AnimatePresence>
      {open && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1E18]/75"
          />
          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[380px] rounded-[26px] overflow-hidden bg-[#10221D] border border-white/15 shadow-2xl text-white"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A1714]">
              <motion.div
                key={chapter}
                initial={{scale: 1.06, opacity: 0.7}}
                animate={{scale: playing ? 1 : 1.03, opacity: 1}}
                transition={{duration: 3.6, ease: 'easeOut'}}
                className="relative w-full h-full"
              >
                <Image
                  src={chapters[chapter].image}
                  alt={chapters[chapter].title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1714] via-[#0A1714]/25 to-black/35" />

              <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-wide text-white/90">
                  {isAr ? 'جولة في عيادة سمايل أورا' : 'SmileAura Clinic Film'}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق الفيديو' : 'Close video modal'}
                  className="min-h-[38px] min-w-[38px] rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/65 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5">
                <p className="text-[11px] font-semibold text-[#6EE7B7]">
                  {chapters[chapter].title}
                </p>
                <p className="text-xs text-white/90 mt-0.5 leading-snug">
                  {chapters[chapter].caption}
                </p>

                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/15">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      aria-label={playing ? 'Pause reel' : 'Play reel'}
                      className="w-9 h-9 rounded-full bg-white text-[#142621] flex items-center justify-center hover:bg-[#EAF6F1] transition-colors"
                    >
                      {playing ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                      className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                    >
                      {muted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {chapters.map((c, idx) => (
                      <button
                        key={c.title}
                        type="button"
                        onClick={() => setChapter(idx)}
                        aria-label={`View ${c.title}`}
                        className={`h-1.5 rounded-full transition-all ${
                          chapter === idx
                            ? 'w-6 bg-[#34D399]'
                            : 'w-2 bg-white/35'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#122620] flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  {isAr ? 'عِش التجربة بنفسك' : 'Experience it in person'}
                </p>
                <p className="text-[11px] text-white/70">
                  {isAr ? 'استشارة ابتسامة رقمية خاصة' : 'Private digital smile consultation'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookClick();
                }}
                className="shrink-0 min-h-[42px] px-4 rounded-full bg-[#148367] hover:bg-[#199978] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>{isAr ? 'احجز زيارة' : 'Book Visit'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 4. About Clinic & Technology Sheet */
export function AboutDetailSheet({
  open,
  lang = 'en',
  onClose,
  onBookClick,
}: {
  open: boolean;
  lang?: Locale;
  onClose: () => void;
  onBookClick: () => void;
}) {
  const isAr = lang === 'ar';
  const pillars = isAr
    ? [
        {
          title: 'تصميم الابتسامة الرقمي 3D',
          detail: 'عاين شكل ابتسامتك الدقيق بعد العلاج قبل البدء بأي إجراء.',
        },
        {
          title: 'طب الأسنان بالليزر بدون ألم',
          detail: 'بروتوكولات هادئة ولطيفة تزيل القلق والخوف من العيادة.',
        },
        {
          title: 'معايير تعقيم سويسرية',
          detail: 'تنقية هواء طبية وأدوات معقمة ومغلفة لكل مريض على حدة.',
        },
      ]
    : [
        {
          title: '3D Digital Smile Design',
          detail: 'Preview your exact post-treatment smile before any procedure.',
        },
        {
          title: 'Pain-Free Laser Dentistry',
          detail: 'Gentle acoustic & laser protocols that eliminate drill anxiety.',
        },
        {
          title: 'Swiss Sterilization Standards',
          detail: 'Hospital-grade air filtration and individually sealed tools.',
        },
      ];

  return (
    <AnimatePresence>
      {open && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/50"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6 max-h-[85vh] overflow-y-auto no-scrollbar"
          >
            <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-4" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#148367]">
                  {isAr ? 'فلسفتنا الطبية' : 'Our Philosophy'}
                </p>
                <h3 className="font-serif text-xl font-bold text-[#142621] mt-0.5">
                  {isAr ? 'رعاية تجمع الهدوء والدقة' : 'Crafted Around Calm & Precision'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close about sheet'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#F4FAF7] border border-[#DCECE6] p-3.5"
                >
                  <p className="text-xs font-bold text-[#142621]">
                    {pillar.title}
                  </p>
                  <p className="text-[12px] text-[#3E524C] mt-1 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookClick();
              }}
              className="mt-5 w-full min-h-[48px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(20,131,103,0.45)] transition-colors"
            >
              <span>{isAr ? 'احجز جولة واستشارة' : 'Schedule a Clinic Tour'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 5. Effortless 1-Tap Appointment Booking Sheet (Direct Send to WhatsApp +213674361675) */
function BookingFormContent({
  lang = 'en',
  initialServiceId,
  initialPlanLabel,
  onClose,
}: {
  lang?: Locale;
  initialServiceId?: string;
  initialPlanLabel?: string;
  onClose: () => void;
}) {
  const isAr = lang === 'ar';
  const servicesList = isAr ? AR_SERVICES : DENTAL_SERVICES;
  const pricingList = isAr ? AR_PRICING_TIERS : PRICING_TIERS;
  const casesList = isAr ? AR_BEFORE_AFTER_CASES : BEFORE_AFTER_CASES;

  const defaultToday = new Date().toISOString().split('T')[0];

  const [showCases, setShowCases] = useState(false);
  const [selectedService, setSelectedService] = useState<ServicePhotoKey>(
    (initialServiceId as ServicePhotoKey) || 'general',
  );
  const [selectedCaseTitle, setSelectedCaseTitle] = useState<string>(
    initialPlanLabel || '',
  );
  const [dayMode, setDayMode] = useState<'Today' | 'Tomorrow' | 'This Week' | 'Custom'>('Today');
  const [customDate, setCustomDate] = useState<string>(defaultToday);
  const [timeMode, setTimeMode] = useState<'Morning' | 'Afternoon' | 'Evening' | 'Custom'>('Morning');
  const [customTime, setCustomTime] = useState<string>('11:00');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientNote, setPatientNote] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const activeServiceObj =
    servicesList.find((s) => s.id === selectedService) || servicesList[0];
  const activeTierObj = pricingList.find(
    (t) => t.serviceId === selectedService,
  );

  const dayLabels: Record<'Today' | 'Tomorrow' | 'This Week' | 'Custom', string> =
    isAr
      ? {
          Today: 'اليوم',
          Tomorrow: 'غداً',
          'This Week': 'هذا الأسبوع',
          Custom: 'تاريخ مخصص',
        }
      : {
          Today: 'Today',
          Tomorrow: 'Tomorrow',
          'This Week': 'This Week',
          Custom: 'Pick Date',
        };

  const timeLabels: Record<'Morning' | 'Afternoon' | 'Evening' | 'Custom', string> =
    isAr
      ? {
          Morning: 'صباحاً',
          Afternoon: 'ظهراً',
          Evening: 'مساءً',
          Custom: 'وقت مخصص',
        }
      : {
          Morning: 'Morning',
          Afternoon: 'Afternoon',
          Evening: 'Evening',
          Custom: 'Pick Time',
        };

  const finalDateLabel =
    dayMode === 'Custom' ? customDate || defaultToday : dayLabels[dayMode];
  const finalTimeLabel =
    timeMode === 'Custom'
      ? customTime || '11:00'
      : isAr
        ? timeMode === 'Morning'
          ? 'صباحاً (9 ص – 1 م)'
          : timeMode === 'Afternoon'
            ? 'ظهراً (1 م – 5 م)'
            : 'مساءً (5 م – 8 م)'
        : timeMode === 'Morning'
          ? 'Morning (9 AM – 1 PM)'
          : timeMode === 'Afternoon'
            ? 'Afternoon (1 PM – 5 PM)'
            : 'Evening (5 PM – 8 PM)';

  const bookingSummaryLabel = selectedCaseTitle || activeServiceObj.title;
  const whatsappConfirmMsg = isAr
    ? [
        `مرحباً عيادة سمايل أورا! طلب حجز جديد:`,
        `• الاسم: ${patientName.trim()}`,
        `• الهاتف: ${patientPhone.trim()}`,
        `• الخدمة: ${bookingSummaryLabel}${activeTierObj ? ` (${activeTierObj.price})` : ''}`,
        `• اليوم المفضل: ${finalDateLabel}`,
        `• الوقت المفضل: ${finalTimeLabel}`,
        patientNote.trim() ? `• ملاحظة: ${patientNote.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : [
        `Hello SmileAura! New Booking Request:`,
        `• Name: ${patientName.trim()}`,
        `• Phone: ${patientPhone.trim()}`,
        `• Service: ${bookingSummaryLabel}${activeTierObj ? ` (${activeTierObj.price})` : ''}`,
        `• Preferred Day: ${finalDateLabel}`,
        `• Preferred Time: ${finalTimeLabel}`,
        patientNote.trim() ? `• Note: ${patientNote.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');

  const whatsappDirectHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappConfirmMsg,
  )}`;

  const handleDirectSend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (patientName.trim().length < 2) {
      e.preventDefault();
      setError(isAr ? 'يرجى كتابة اسمك الكامل.' : 'Please enter your name.');
      return;
    }
    if (patientPhone.trim().length < 6) {
      e.preventDefault();
      setError(
        isAr ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter your phone number.',
      );
      return;
    }
    setError('');
    setConfirmed(true);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6 max-h-[88vh] overflow-y-auto no-scrollbar"
    >
      <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-3.5" />

      {confirmed ? (
        <div className="py-4 text-center">
          <div className="w-14 h-14 rounded-full bg-[#E8F6F0] border border-[#BEE3D4] text-[#148367] flex items-center justify-center mx-auto">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#142621] mt-3">
            {isAr ? 'تم الإرسال للواتساب' : 'Sent to WhatsApp'}
          </h3>
          <p className="text-xs text-[#4C5E59] mt-1.5 max-w-[285px] mx-auto leading-relaxed">
            {isAr ? (
              <>
                شكراً لك، <span className="font-semibold">{patientName}</span>. تم إرسال طلب حجز{' '}
                <span className="font-semibold text-[#148367]">
                  {bookingSummaryLabel}
                </span>{' '}
                مباشرة إلى واتساب العيادة.
              </>
            ) : (
              <>
                Thank you, <span className="font-semibold">{patientName}</span>. Your booking for{' '}
                <span className="font-semibold text-[#148367]">
                  {bookingSummaryLabel}
                </span>{' '}
                was sent directly to our clinic WhatsApp.
              </>
            )}
          </p>

          <div
            className={`mt-4 rounded-2xl bg-[#F4FAF7] border border-[#DCECE6] p-3.5 ${
              isAr ? 'text-right' : 'text-left'
            } space-y-2 text-xs`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[#5B6D68] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#148367]" />
                {isAr ? 'اليوم' : 'Day'}
              </span>
              <span className="font-semibold text-[#142621] tabular-nums">
                {finalDateLabel}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5B6D68] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#148367]" />
                {isAr ? 'الوقت' : 'Time'}
              </span>
              <span className="font-semibold text-[#142621] tabular-nums">
                {finalTimeLabel}
              </span>
            </div>
            {patientNote.trim() && (
              <div className="pt-1.5 border-t border-[#DFECE7]">
                <p className="text-[#5B6D68] font-medium mb-0.5">
                  {isAr ? 'ملاحظتك' : 'Your Note'}
                </p>
                <p className="text-[#142621] leading-snug">{patientNote}</p>
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon size="sm" />
              <span>
                {isAr ? 'فتح محادثة الواتساب مجدداً' : 'Open WhatsApp Chat Again'}
              </span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-full bg-[#F1F8F5] hover:bg-[#E4F2EC] text-[#142621] text-[13px] font-semibold transition-colors"
            >
              {isAr ? 'إغلاق' : 'Done'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-bold text-[#148367]">
                {isAr ? 'حجز سريع في خطوة واحدة' : 'Fast 1-Step Booking'}
              </p>
              <h3 className="font-serif text-xl font-bold text-[#142621] leading-tight">
                {isAr ? 'احجز موعدك الآن' : 'Book Your Appointment'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? 'إغلاق نموذج الحجز' : 'Close booking form'}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 1. Simple 1-Tap Service Picker (+ Optional Before/After Cases) */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <p className="text-[12.5px] font-semibold text-[#2B3E38]">
                {isAr ? 'الخدمة المطلوبة' : 'Treatment'}
              </p>
              <button
                type="button"
                onClick={() => setShowCases((prev) => !prev)}
                className="text-[11px] font-bold text-[#148367] hover:underline"
              >
                {showCases
                  ? isAr
                    ? 'العودة للخدمات'
                    : 'Back to Services'
                  : isAr
                    ? 'تصفح الحالات (10)'
                    : 'Browse Cases (10)'}
              </button>
            </div>

            {!showCases ? (
              <div className="flex flex-wrap gap-1.5">
                {servicesList.map((srv) => {
                  const active =
                    selectedService === srv.id && !selectedCaseTitle;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => {
                        setSelectedService(srv.id);
                        setSelectedCaseTitle('');
                      }}
                      className={`min-h-[36px] px-3 rounded-full text-[12px] font-semibold border transition-colors ${
                        active || (selectedService === srv.id && !showCases)
                          ? 'bg-[#148367] border-[#148367] text-white'
                          : 'bg-[#F7FBF9] border-[#DCECE6] text-[#2B3E38] hover:border-[#148367]/50'
                      }`}
                    >
                      {srv.title} · {srv.startingPrice}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex gap-2 overflow-x-auto no-scrollbar slider-pan-both pb-1">
                {casesList.map((c) => {
                  const active = selectedCaseTitle === c.title;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedService(c.serviceId);
                        setSelectedCaseTitle(c.title);
                      }}
                      className={`shrink-0 w-[138px] rounded-xl p-1.5 border ${
                        isAr ? 'text-right' : 'text-left'
                      } transition-colors ${
                        active
                          ? 'border-2 border-[#148367] bg-[#F1FAF6]'
                          : 'border-[#DCECE6] bg-white'
                      }`}
                    >
                      <div className="relative h-12 w-full rounded-lg overflow-hidden bg-[#EAF5F0]">
                        <Image
                          src={SERVICE_THUMBS[c.serviceId]}
                          alt={c.title}
                          fill
                          sizes="138px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center"
                        />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#142621]/75 text-white text-[9.5px] font-bold">
                          #{c.caseNumber}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-[#142621] mt-1 line-clamp-1">
                        {c.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {selectedCaseTitle && (
              <p className="text-[11.5px] text-[#148367] font-semibold mt-1.5">
                {isAr ? `الاختيار: ${selectedCaseTitle}` : `Selected: ${selectedCaseTitle}`}
              </p>
            )}
          </div>

          {/* 2. Fast 1-Tap Day & Time Presets (with Optional Custom Picker) */}
          <div className="space-y-2.5">
            <div>
              <p className="text-[12.5px] font-semibold text-[#2B3E38] mb-1.5">
                {isAr ? 'اليوم المفضل' : 'Preferred Day'}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Today', 'Tomorrow', 'This Week', 'Custom'] as const).map(
                  (d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDayMode(d)}
                      className={`min-h-[36px] px-1.5 rounded-xl text-[11.5px] font-semibold border transition-colors ${
                        dayMode === d
                          ? 'bg-[#E9F7F1] border-[#148367] text-[#148367]'
                          : 'bg-[#F7FBF9] border-[#DCECE6] text-[#2B3E38]'
                      }`}
                    >
                      {dayLabels[d]}
                    </button>
                  ),
                )}
              </div>
              {dayMode === 'Custom' && (
                <input
                  id="booking-free-date"
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="mt-2 w-full min-h-[40px] rounded-xl border border-[#CBE3DA] bg-[#F7FBF9] px-3 text-[13px] font-medium text-[#142621] focus:outline-none focus:ring-2 focus:ring-[#148367]"
                />
              )}
            </div>

            <div>
              <p className="text-[12.5px] font-semibold text-[#2B3E38] mb-1.5">
                {isAr ? 'الوقت المفضل' : 'Preferred Time'}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Morning', 'Afternoon', 'Evening', 'Custom'] as const).map(
                  (t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeMode(t)}
                      className={`min-h-[36px] px-1.5 rounded-xl text-[11.5px] font-semibold border transition-colors ${
                        timeMode === t
                          ? 'bg-[#E9F7F1] border-[#148367] text-[#148367]'
                          : 'bg-[#F7FBF9] border-[#DCECE6] text-[#2B3E38]'
                      }`}
                    >
                      {timeLabels[t]}
                    </button>
                  ),
                )}
              </div>
              {timeMode === 'Custom' && (
                <input
                  id="booking-free-time"
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="mt-2 w-full min-h-[40px] rounded-xl border border-[#CBE3DA] bg-[#F7FBF9] px-3 text-[13px] font-medium text-[#142621] focus:outline-none focus:ring-2 focus:ring-[#148367]"
                />
              )}
            </div>
          </div>

          {/* 3. Simple Name, Phone & Optional Note */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="patient-name"
                className="block text-[12px] font-semibold text-[#2B3E38] mb-1"
              >
                {isAr ? 'الاسم الكامل' : 'Your Name'}
              </label>
              <input
                id="patient-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={isAr ? 'اسمك الكريم' : 'Full name'}
                className="w-full min-h-[42px] rounded-xl border border-[#CBE3DA] bg-[#F7FBF9] px-3 text-[13px] text-[#142621] placeholder:text-[#6B827B] focus:outline-none focus:ring-2 focus:ring-[#148367]"
              />
            </div>
            <div>
              <label
                htmlFor="patient-phone"
                className="block text-[12px] font-semibold text-[#2B3E38] mb-1"
              >
                {isAr ? 'رقم الهاتف' : 'Your Phone'}
              </label>
              <input
                id="patient-phone"
                dir="ltr"
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="+213 6XX XX XX XX"
                className="w-full min-h-[42px] rounded-xl border border-[#CBE3DA] bg-[#F7FBF9] px-3 text-[13px] text-[#142621] placeholder:text-[#6B827B] focus:outline-none focus:ring-2 focus:ring-[#148367]"
              />
            </div>
          </div>

          <input
            id="patient-note"
            type="text"
            value={patientNote}
            onChange={(e) => setPatientNote(e.target.value)}
            placeholder={
              isAr
                ? 'ملاحظة اختيارية (ألم سن، تبييض، استفسار...)'
                : 'Optional note (tooth pain, whitening goal, etc.)'
            }
            aria-label={isAr ? 'ملاحظة اختيارية' : 'Optional patient note'}
            className="w-full min-h-[40px] rounded-xl border border-[#CBE3DA] bg-[#F7FBF9] px-3 text-[12.5px] text-[#142621] placeholder:text-[#6B827B] focus:outline-none focus:ring-2 focus:ring-[#148367]"
          />

          {error && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <a
            href={whatsappDirectHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDirectSend}
            className="w-full min-h-[48px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_20px_-6px_rgba(37,211,102,0.48)] transition-colors"
          >
            <WhatsAppIcon size="sm" />
            <span>
              {isAr ? 'تأكيد وإرسال عبر واتساب' : 'Book & Send on WhatsApp'}
            </span>
            <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          </a>
        </div>
      )}
    </div>
  );
}

export function BookingSheet({
  open,
  lang = 'en',
  initialServiceId,
  initialPlanLabel,
  onClose,
}: {
  open: boolean;
  lang?: Locale;
  initialServiceId?: string;
  initialPlanLabel?: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/55"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full flex items-end justify-center"
          >
            <BookingFormContent
              key={`${lang}-${initialServiceId || 'general'}-${initialPlanLabel || ''}`}
              lang={lang}
              initialServiceId={initialServiceId}
              initialPlanLabel={initialPlanLabel}
              onClose={onClose}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 6. Specialist Bio Sheet */
export function SpecialistBioSheet({
  specialist,
  lang = 'en',
  onClose,
  onBookWithDoctor,
}: {
  specialist: Specialist | null;
  lang?: Locale;
  onClose: () => void;
  onBookWithDoctor: (serviceId: string, doctorLabel: string) => void;
}) {
  const isAr = lang === 'ar';
  return (
    <AnimatePresence>
      {specialist && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/55"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6 max-h-[85vh] overflow-y-auto no-scrollbar"
          >
            <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-4" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#C5E3D8] shrink-0 bg-[#EDF7F3]">
                  <Image
                    src={SPECIALIST_IMAGES[specialist.imagePath] || drSarahImg}
                    alt={specialist.name}
                    fill
                    sizes="64px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#142621] leading-tight">
                    {specialist.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#148367] mt-0.5">
                    {specialist.role} · {specialist.experience}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق السيرة الذاتية' : 'Close specialist bio'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#2E423C] mt-4">
              {specialist.bio}
            </p>

            <div className="mt-4 space-y-2">
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3 flex items-center gap-2.5 text-[13px]">
                <GraduationCap className="w-4 h-4 text-[#148367] shrink-0" />
                <span className="font-medium text-[#182B26]">
                  {specialist.education}
                </span>
              </div>
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3 flex items-center gap-2.5 text-[13px]">
                <Languages className="w-4 h-4 text-[#148367] shrink-0" />
                <span className="font-medium text-[#182B26]">
                  {isAr
                    ? `اللغات: ${specialist.languages}`
                    : `Languages: ${specialist.languages}`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookWithDoctor(specialist.serviceId, specialist.name);
              }}
              className="mt-5 w-full min-h-[48px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(20,131,103,0.45)] transition-colors"
            >
              <span>
                {isAr
                  ? `احجز مع ${specialist.name}`
                  : `Book with ${specialist.name}`}
              </span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 7. Interactive Clinic Map & Directions Sheet */
export function DirectionsSheet({
  open,
  lang = 'en',
  onClose,
  onBookClick,
}: {
  open: boolean;
  lang?: Locale;
  onClose: () => void;
  onBookClick: () => void;
}) {
  const isAr = lang === 'ar';
  const info = isAr ? AR_CLINIC_INFO : CLINIC_INFO;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(info.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/55"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6 max-h-[88vh] overflow-y-auto no-scrollbar"
          >
            <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-3.5" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-bold text-[#148367]">
                  {isAr ? 'موقع العيادة والمواقف' : 'Clinic Location & Valet'}
                </p>
                <h3 className="font-serif text-lg font-bold text-[#142621] mt-0.5">
                  {info.address}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق الخريطة' : 'Close directions sheet'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Full Interactive Pan & Zoom Map */}
            <div className="mt-3">
              <InteractiveClinicMap lang={lang} mode="full" />
            </div>

            <div className="mt-3.5 space-y-2 text-[12.5px] text-[#2E423C]">
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#148367] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#142621]">
                    {isAr
                      ? 'حي جميرا للعافية، الجناح 204'
                      : 'Jumeirah Wellness District, Suite 204'}
                  </p>
                  <p className="text-[11.5px] text-[#3B4F49] mt-0.5">
                    {isAr
                      ? 'خدمة صف سيارات مجانية عند المدخل الرئيسي.'
                      : 'Complimentary underground valet parking at main entrance.'}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-medium text-[#182B26]">
                  <Clock className="w-4 h-4 text-[#148367] shrink-0" />
                  <span>{info.hours}</span>
                </span>
                <a
                  href={info.phoneHref}
                  className="font-semibold text-[#148367] hover:underline shrink-0"
                >
                  {isAr ? 'اتصال' : 'Call'}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=25.2048,55.2708"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] rounded-full border border-[#148367] text-[#148367] hover:bg-[#F2FAF7] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{isAr ? 'الاتجاهات GPS' : 'GPS Directions'}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookClick();
                }}
                className="min-h-[44px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{isAr ? 'احجز زيارة' : 'Book Visit'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="mt-2 w-full min-h-[36px] rounded-full bg-[#F5FAF7] text-[#354B45] text-[11.5px] font-semibold hover:bg-[#E7F4EE] transition-colors"
            >
              {copied
                ? isAr
                  ? '✓ تم نسخ العنوان'
                  : '✓ Address Copied'
                : isAr
                  ? 'نسخ عنوان العيادة'
                  : 'Copy Clinic Address'}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 8. WhatsApp Instant Booking & Concierge Sheet */
function WhatsAppSheetInner({
  lang,
  onClose,
}: {
  lang: Locale;
  onClose: () => void;
}) {
  const isAr = lang === 'ar';
  const servicesList = isAr ? AR_SERVICES : DENTAL_SERVICES;
  const timeWindows = isAr
    ? [
        'صباحاً (9 ص – 1 م)',
        'ظهراً (1 م – 5 م)',
        'مساءً (5 م – 8 م)',
        'أقرب موعد متاح',
      ]
    : [
        'Morning (9 AM – 1 PM)',
        'Afternoon (1 PM – 5 PM)',
        'Evening (5 PM – 8 PM)',
        'Earliest Available',
      ];

  const [selectedTreatment, setSelectedTreatment] = useState(
    servicesList[1].title,
  );
  const [preferredTime, setPreferredTime] = useState(timeWindows[0]);

  const presetMessage = isAr
    ? `مرحباً عيادة سمايل أورا! أرغب في حجز فوري لخدمة ${selectedTreatment} (${preferredTime}).`
    : `Hello SmileAura Dental Clinic! I would like an instant booking for ${selectedTreatment} (${preferredTime}).`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    presetMessage,
  )}`;

  return (
    <motion.div
      dir={isAr ? 'rtl' : 'ltr'}
      initial={{y: '100%'}}
      animate={{y: 0}}
      exit={{y: '100%'}}
      transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
      className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6"
    >
      <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-4" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-11 h-11 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 text-[#0F7B58] flex items-center justify-center shrink-0">
            <WhatsAppIcon size="md" />
          </span>
          <div>
            <p className="text-[12px] font-bold text-[#148367]">
              {isAr ? 'رد فوري من الاستقبال' : 'Instant Concierge Reply'}
            </p>
            <h3 className="font-serif text-xl font-bold text-[#142621] leading-tight">
              {isAr ? 'حجز سريع عبر واتساب' : 'WhatsApp Quick Booking'}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق' : 'Close WhatsApp booking sheet'}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <p className="text-[12.5px] font-semibold text-[#2B3E38] mb-1.5">
            {isAr ? 'اختر العلاج' : 'Choose Treatment'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {servicesList.map((srv) => {
              const active = selectedTreatment === srv.title;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setSelectedTreatment(srv.title)}
                  className={`min-h-[38px] px-3 rounded-full text-[12px] font-semibold border transition-colors ${
                    active
                      ? 'bg-[#148367] border-[#148367] text-white'
                      : 'bg-[#F7FBF9] border-[#DCECE6] text-[#2B3E38] hover:border-[#148367]/50'
                  }`}
                >
                  {srv.title}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[12.5px] font-semibold text-[#2B3E38] mb-1.5">
            {isAr ? 'الفترة المناسبة' : 'Preferred Time Window'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {timeWindows.map((windowLabel) => {
              const active = preferredTime === windowLabel;
              return (
                <button
                  key={windowLabel}
                  type="button"
                  onClick={() => setPreferredTime(windowLabel)}
                  className={`min-h-[40px] px-2.5 rounded-xl text-[12px] font-semibold border transition-colors ${
                    active
                      ? 'bg-[#E9F7F1] border-[#148367] text-[#148367]'
                      : 'bg-[#F7FBF9] border-[#DCECE6] text-[#2B3E38]'
                  }`}
                >
                  {windowLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-[#F4FAF7] border border-[#DCECE6] p-3 text-[12px] text-[#354B45]">
          <p className="font-semibold text-[#142621] mb-0.5">
            {isAr ? 'معاينة الرسالة الجاهزة' : 'Ready Message Preview'}
          </p>
          <p className="leading-relaxed">&ldquo;{presetMessage}&rdquo;</p>
        </div>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="mt-4 w-full min-h-[48px] rounded-full bg-[#199968] hover:bg-[#137D54] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(25,153,104,0.48)] transition-colors"
      >
        <WhatsAppIcon size="sm" />
        <span>
          {isAr ? 'بدء محادثة واتساب الآن' : 'Start Instant WhatsApp Chat'}
        </span>
        <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
      </a>
    </motion.div>
  );
}

export function WhatsAppBookingSheet({
  open,
  lang = 'en',
  onClose,
}: {
  open: boolean;
  lang?: Locale;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/55"
          />
          <WhatsAppSheetInner key={lang} lang={lang} onClose={onClose} />
        </div>
      )}
    </AnimatePresence>
  );
}

/* 9. Legal Info Sheet (Privacy Policy / Terms of Service) */
export function LegalSheet({
  topic,
  lang = 'en',
  onClose,
}: {
  topic: 'privacy' | 'terms' | null;
  lang?: Locale;
  onClose: () => void;
}) {
  const isAr = lang === 'ar';
  return (
    <AnimatePresence>
      {topic && (
        <div dir={isAr ? 'rtl' : 'ltr'} className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D211B]/55"
          />
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full sm:max-w-[412px] bg-white rounded-t-[28px] border-t border-[#DCECE6] shadow-2xl p-5 pb-6"
          >
            <div className="w-10 h-1 bg-[#D2E3DD] rounded-full mx-auto mb-4" />
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-xl font-bold text-[#142621]">
                {topic === 'privacy'
                  ? isAr
                    ? 'سياسة الخصوصية'
                    : 'Privacy Policy'
                  : isAr
                    ? 'شروط الخدمة'
                    : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close legal details'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F3FAF7] text-[#374B45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#2E423C] mt-3">
              {topic === 'privacy'
                ? isAr
                  ? 'تحمي عيادة سمايل أورا جميع طلبات الاستشارة والفحوصات وبيانات التواصل بسرية طبية تامة، وتُستخدم البيانات المرسلة حصرياً لتنسيق موعدك العلاجي.'
                  : 'SmileAura Dental Clinic protects all patient consultation requests, diagnostic scans, and contact details under strict UAE healthcare confidentiality standards. Submitted booking details are used solely to coordinate your clinical visit.'
                : isAr
                  ? 'يضمن الحجز عبر الإنترنت تخصيص موعد مع الطبيب المختص، ويمكن تعديل الموعد أو إلغاؤه مجاناً قبل الزيارة بـ 12 ساعة على الأقل.'
                  : 'Appointments booked online reserve a dedicated specialist consultation slot. Rescheduling or cancellations are accepted free of charge up to 12 hours prior to your scheduled clinic visit.'}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full min-h-[44px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold transition-colors"
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
