'use client';

import React, {useState, useEffect, useRef} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {
  Menu,
  ArrowRight,
  Play,
  Award,
  Users,
  Star,
  Smile,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  MapPin,
  Phone,
  Mail,
  Clock,
  Check,
  Instagram,
  Facebook,
  Youtube,
  Music2,
  Globe,
} from 'lucide-react';
import {WHATSAPP_NUMBER, type ServicePhotoKey} from '@/lib/clinic-data';
import {getClinicData, type Locale} from '@/lib/clinic-i18n';
import {
  NavigationDrawer,
  ServiceDetailSheet,
  VideoTourModal,
  AboutDetailSheet,
  BookingSheet,
  SpecialistBioSheet,
  DirectionsSheet,
  WhatsAppBookingSheet,
  LegalSheet,
  ServiceGlyph,
  WhatsAppIcon,
} from '@/components/ClinicModals';
import BeforeAfterSection from '@/components/BeforeAfterSection';
import ClinicGallerySection from '@/components/ClinicGallerySection';
import DesktopQrCompanion from '@/components/DesktopQrCompanion';
import InteractiveClinicMap from '@/components/InteractiveClinicMap';
import heroSmileImg from '@/src/assets/images/hero_dental_smile_1797545733331.jpg';
import clinicSuiteImg from '@/src/assets/images/about_dental_clinic_1797545733030.jpg';
import ctaSmileImg from '@/src/assets/images/cta_dental_transformation_1797555196151.jpg';
import testimonialSarahImg from '@/src/assets/images/testimonial_sarah_1797546372492.jpg';
import testimonialLaylaImg from '@/src/assets/images/testimonial_layla_1797547239663.jpg';
import testimonialOmarImg from '@/src/assets/images/testimonial_omar_1797547241767.jpg';
import drSarahImg from '@/src/assets/images/doctor_sarah_mitchell_1797546372012.jpg';
import drDavidImg from '@/src/assets/images/doctor_david_thompson_1797546372710.jpg';
import drEmmaImg from '@/src/assets/images/doctor_emma_wilson_1797546373465.jpg';
import drJamesImg from '@/src/assets/images/doctor_james_clark_1797546372069.jpg';
import serviceGeneralImg from '@/src/assets/images/service_general_care_1797547755721.jpg';
import serviceCosmeticImg from '@/src/assets/images/service_cosmetic_veneers_1797547755589.jpg';
import serviceOrthoImg from '@/src/assets/images/service_ortho_aligners_1797547755619.jpg';
import serviceImplantImg from '@/src/assets/images/service_dental_implants_1797547755897.jpg';
import serviceWhiteningImg from '@/src/assets/images/service_teeth_whitening_1797547756907.jpg';

const SPECIALIST_PHOTOS: Record<string, typeof drSarahImg> = {
  sarah: drSarahImg,
  david: drDavidImg,
  emma: drEmmaImg,
  james: drJamesImg,
};

const TESTIMONIAL_PHOTOS = {
  sarah: testimonialSarahImg,
  layla: testimonialLaylaImg,
  omar: testimonialOmarImg,
};

const SERVICE_PHOTOS: Record<ServicePhotoKey, typeof serviceGeneralImg> = {
  general: serviceGeneralImg,
  cosmetic: serviceCosmeticImg,
  orthodontics: serviceOrthoImg,
  implants: serviceImplantImg,
  whitening: serviceWhiteningImg,
};

function SectionEyebrow({label}: {label: string}) {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
      <span className="text-[12.5px] font-semibold text-[#334A43] tracking-wide">
        {label}
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
    </div>
  );
}

export default function SmileAuraScreen() {
  const [lang, setLang] = useState<Locale>('en');
  const isAr = lang === 'ar';
  const data = getClinicData(lang);
  const clinicInfo = data.info;
  const clinicStats = data.stats;
  const servicesList = data.services;
  const pricingList = data.pricing;
  const specialistsList = data.specialists;
  const testimonialsList = data.testimonials;
  const faqList = data.faq;

  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [legalTopic, setLegalTopic] = useState<'privacy' | 'terms' | null>(null);

  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [selectedTierId, setSelectedTierId] = useState<string>('braces');
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>(
    specialistsList[0].id,
  );
  const [activeSpecialistId, setActiveSpecialistId] = useState<string | null>(
    null,
  );
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    serviceId?: string;
    planLabel?: string;
  }>({open: false});

  const activeService =
    servicesList.find((s) => s.id === activeServiceId) || null;
  const activeSpecialist =
    specialistsList.find((d) => d.id === activeSpecialistId) || null;

  const pricingTrackRef = useRef<HTMLDivElement | null>(null);
  const pricingCardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const reviewsTrackRef = useRef<HTMLDivElement | null>(null);
  const reviewRafRef = useRef<number | null>(null);

  const centerPricingCard = (
    tierId: string,
    behavior: ScrollBehavior = 'smooth',
  ) => {
    const track = pricingTrackRef.current;
    const card = pricingCardRefs.current[tierId];
    if (!track || !card) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({left: Math.max(0, targetLeft), behavior});
  };

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      centerPricingCard('braces', 'auto');
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const openBooking = (serviceId?: string, planLabel?: string) => {
    setBookingState({open: true, serviceId, planLabel});
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const slidePricing = (direction: -1 | 1) => {
    const track = pricingTrackRef.current;
    if (!track) return;
    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    pricingList.forEach((tier, idx) => {
      const card = pricingCardRefs.current[tier.id];
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const distance = Math.abs(cardCenter - viewportCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    const nextIdx = Math.max(
      0,
      Math.min(pricingList.length - 1, closestIdx + direction),
    );
    const nextTier = pricingList[nextIdx];
    if (nextTier) {
      setSelectedTierId(nextTier.id);
      centerPricingCard(nextTier.id, 'smooth');
    }
  };

  const scrollToReview = (targetIdx: number) => {
    const len = testimonialsList.length;
    const wrapped = ((targetIdx % len) + len) % len;
    setReviewIndex(wrapped);
    const track = reviewsTrackRef.current;
    if (!track) return;
    track.scrollTo({
      left: wrapped * track.clientWidth,
      behavior: 'smooth',
    });
  };

  const handleReviewsScroll = () => {
    if (reviewRafRef.current !== null) return;
    reviewRafRef.current = window.requestAnimationFrame(() => {
      reviewRafRef.current = null;
      const track = reviewsTrackRef.current;
      if (!track || track.clientWidth === 0) return;
      const idx = Math.round(track.scrollLeft / track.clientWidth);
      if (idx >= 0 && idx < testimonialsList.length) {
        setReviewIndex(idx);
      }
    });
  };

  const selectedSpecialistObj =
    specialistsList.find((d) => d.id === selectedSpecialistId) ||
    specialistsList[0];

  return (
    <main
      dir={isAr ? 'rtl' : 'ltr'}
      lang={lang}
      className="min-h-screen w-full bg-gradient-to-br from-[#EAF1EE] via-[#F5F9F7] to-[#E1EDE7] sm:py-6 sm:px-3 md:px-4 flex items-start justify-center min-[660px]:gap-4 lg:gap-8"
    >
      {/* Native-Scroll Mobile Shell */}
      <div className="relative w-full sm:max-w-[396px] lg:max-w-[412px] shrink-0 bg-[#FAFDFC] sm:rounded-[48px] sm:border-[10px] sm:border-[#1A2220] sm:shadow-[0_34px_90px_-18px_rgba(15,44,35,0.32)] overflow-x-clip flex flex-col">
        {/* Dynamic Island Bezel on Desktop Showcase */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center justify-center pt-2.5 pb-1 bg-[#F5FAF7]"
        >
          <div className="w-[96px] h-[24px] rounded-full bg-[#111715]" />
        </div>

        {/* 1. Seamless Overlapping Header (Scrolls Naturally With Page) */}
        <header className="relative z-30 h-14 px-3.5 flex items-center justify-between gap-1.5 bg-transparent">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className={`flex items-center gap-2 ${
              isAr ? 'text-right pl-1' : 'text-left pr-1'
            } shrink-0 focus-visible:outline-2 focus-visible:outline-[#148367] rounded-xl`}
          >
            <span className="w-8 h-8 rounded-xl bg-white/95 border border-[#C5E3D8] shadow-xs flex items-center justify-center text-[#148367]">
              <Smile className="w-[18px] h-[18px]" strokeWidth={2.1} />
            </span>
            <span className="flex flex-col">
              <span className="font-serif font-bold text-[15.5px] leading-none text-[#142621] tracking-tight whitespace-nowrap">
                {isAr ? 'سمايل أورا' : 'SmileAura'}
              </span>
              <span className="text-[10.5px] font-semibold text-[#3B504A] leading-none mt-1 whitespace-nowrap">
                {isAr ? 'عيادة طب الأسنان' : 'Dental Clinic'}
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
              aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              className="min-h-[36px] px-2.5 rounded-full bg-white/95 hover:bg-white border border-[#C5E3D8] text-[11.5px] font-bold text-[#148367] inline-flex items-center gap-1 shadow-xs transition-colors duration-150 whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={2.1} />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="min-h-[38px] px-3 py-1.5 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 shadow-[0_6px_16px_-6px_rgba(20,131,103,0.45)] transition-colors duration-150"
            >
              <span>{isAr ? 'احجز الآن' : 'Book Now'}</span>
              <ArrowRight
                className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`}
                strokeWidth={2.2}
              />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={isAr ? 'فتح قائمة التنقل' : 'Open navigation menu'}
              className={`min-h-[40px] min-w-[40px] ${
                isAr ? '-ml-1.5' : '-mr-1.5'
              } flex items-center justify-center rounded-full text-[#182B26] hover:bg-white/75 hover:text-[#148367] transition-colors duration-150`}
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </header>

        {/* 2. Hero Section */}
        <section
          id="hero"
          className="relative -mt-14 pt-14 overflow-hidden bg-[#F5FAF7] min-h-[430px]"
        >
          <div className="absolute inset-0 pointer-events-none select-none">
            <Image
              src={heroSmileImg}
              alt={
                isAr
                  ? 'مريضة مبتسمة أثناء فحص لطيف في عيادة سمايل أورا'
                  : 'Smiling patient during gentle dental mirror check at SmileAura Dental Clinic'
              }
              fill
              priority
              sizes="420px"
              referrerPolicy="no-referrer"
              className={`object-cover object-[86%_16%] contrast-[1.05] saturate-[1.05] ${
                isAr ? '-scale-x-100' : ''
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: isAr
                  ? 'linear-gradient(270deg, #F5FAF7 0%, #F5FAF7 28%, rgba(245, 250, 247, 0.88) 38%, rgba(245, 250, 247, 0.18) 46%, rgba(245, 250, 247, 0) 54%)'
                  : 'linear-gradient(90deg, #F5FAF7 0%, #F5FAF7 26%, rgba(245, 250, 247, 0.85) 35%, rgba(245, 250, 247, 0.18) 44%, rgba(245, 250, 247, 0) 52%)',
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute ${
              isAr ? '-right-20 rotate-[10deg]' : '-left-20 rotate-[-10deg]'
            } top-14 w-[210px] h-[190px] rounded-[58%_42%_65%_35%/48%_60%_40%_52%] bg-[#E2F3EC]/70`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute ${
              isAr ? '-right-14 rotate-[-8deg]' : '-left-14 rotate-[8deg]'
            } bottom-10 w-[215px] h-[135px] rounded-[65%_35%_45%_55%/55%_40%_60%_45%] bg-[#D7EDE4]/60`}
          />

          <motion.div
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className={`relative z-10 max-w-[63%] ${
              isAr ? 'pr-4' : 'pl-4'
            } pt-3 pb-16`}
          >
            <p className="text-[12.5px] font-bold text-[#11765C] tracking-wide mb-2">
              {isAr ? 'عناية فاخرة بالأسنان' : 'Premium Dental Care'}
            </p>

            {isAr ? (
              <h1 className="font-serif font-bold text-[30px] leading-[1.18] text-[#142621] [text-wrap:balance]">
                ابتسامتك
                <br />
                المثالية، هي
                <span className="block font-bold text-[#148367] text-[35px] leading-[1.12] mt-0.5">
                  أولويتنا
                </span>
              </h1>
            ) : (
              <h1 className="font-serif font-bold text-[31px] leading-[1.08] tracking-[-0.015em] text-[#142621] [text-wrap:balance]">
                Your Perfect
                <br />
                Smile, Our
                <span className="block italic font-medium text-[#148367] text-[38px] leading-[1.04] mt-0.5">
                  Priority
                </span>
              </h1>
            )}

            <p className="text-[13px] leading-[1.55] font-medium text-[#2A3D37] mt-2.5 max-w-[210px]">
              {isAr
                ? 'رعاية أسنان متقدمة في عيادة حديثة، لابتسامة أكثر صحة وجاذبية وثقة.'
                : 'Advanced dental care in a modern clinic, for a healthier and more confident smile.'}
            </p>

            <div className="mt-4 flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="min-h-[44px] px-4.5 py-2.5 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shadow-[0_12px_24px_-8px_rgba(20,131,103,0.48)] transition-colors duration-150"
              >
                <span>{isAr ? 'احجز موعدك الآن' : 'Book Appointment'}</span>
                <ArrowRight
                  className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`}
                  strokeWidth={2.2}
                />
              </button>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-2.5 pe-2 rounded-full group focus-visible:outline-2 focus-visible:outline-[#148367]"
              >
                <span className="w-9 h-9 rounded-full bg-white border border-[#D4E7E0] shadow-sm flex items-center justify-center text-[#148367] group-hover:scale-105 transition-transform duration-150">
                  <Play className="w-4 h-4 fill-[#148367] ml-0.5" />
                </span>
                <span className="text-[13px] font-bold text-[#142621] group-hover:text-[#148367] transition-colors duration-150 whitespace-nowrap">
                  {isAr ? 'شاهد جولة العيادة' : 'Watch Video'}
                </span>
              </button>
            </div>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-8 w-[64%] h-14 rounded-[100%] bg-[#E4F3EC] z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-6 w-[62%] h-14 rounded-[100%] bg-[#FAFDFC] z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 inset-x-[-10%] h-13 rounded-[100%] bg-[#FAFDFC] z-10"
          />
        </section>

        {/* 3. Floating Stats / Trust Bar */}
        <section
          aria-label={isAr ? 'مؤشرات ثقة العيادة' : 'Clinic trust metrics'}
          className="relative z-20 -mt-8 mx-4"
        >
          <div className="bg-white rounded-2xl border border-[#E4EFEA] shadow-[0_14px_34px_-14px_rgba(16,60,48,0.16)] px-1.5 py-3.5 grid grid-cols-3 divide-x divide-[#E6EFEA]">
            {clinicStats.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center justify-center gap-2 px-1.5"
              >
                <span className="text-[#148367] shrink-0">
                  {stat.icon === 'award' && (
                    <Award className="w-5 h-5" strokeWidth={1.75} />
                  )}
                  {stat.icon === 'users' && (
                    <Users className="w-5 h-5" strokeWidth={1.75} />
                  )}
                  {stat.icon === 'star' && (
                    <Star className="w-5 h-5" strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0">
                  <p
                    dir="ltr"
                    className="text-[16.5px] font-extrabold text-[#142621] leading-none tabular-nums"
                  >
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-semibold text-[#3B4F49] leading-[1.2] mt-1">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Our Services Section */}
        <section id="services" className="scroll-mt-16 pt-7 pb-2 px-4">
          <div className="text-center mb-4">
            <SectionEyebrow label={isAr ? 'خدماتنا' : 'Our Services'} />
            <h2 className="font-serif text-[23px] font-bold text-[#142621] tracking-tight mt-1.5 [text-wrap:balance]">
              {isAr
                ? 'حلول طبية وتجميلية شاملة'
                : 'Comprehensive Dental Solutions'}
            </h2>
          </div>

          <div className="space-y-2.5">
            {servicesList.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceId(service.id)}
                className="w-full min-h-[54px] rounded-full bg-gradient-to-r from-[#F3FAF7] to-[#EAF6F1] hover:from-[#E5F4EE] hover:to-[#DCF0E8] border border-[#C8E2D8] px-2.5 py-1.5 flex items-center justify-between transition-colors duration-150 group focus-visible:outline-2 focus-visible:outline-[#148367]"
              >
                <span className="w-9 h-9 rounded-full bg-white border border-[#CBE3DA] flex items-center justify-center text-[#148367] shrink-0">
                  <ServiceGlyph iconKey={service.icon} className="w-4 h-4" />
                </span>
                <span className="flex-1 text-start ps-3 text-[14.5px] font-semibold text-[#142621] truncate">
                  {service.title}
                </span>
                <ArrowRight
                  className={`w-4 h-4 text-[#148367] mx-2 transition-transform duration-150 shrink-0 ${
                    isAr
                      ? 'rotate-180 group-hover:-translate-x-0.5'
                      : 'group-hover:translate-x-0.5'
                  }`}
                  strokeWidth={2}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 5. Interactive Before & After Section (Instant Visual Proof Right After Services) */}
        <BeforeAfterSection
          lang={lang}
          onBookCase={(serviceId, label) => openBooking(serviceId, label)}
        />

        {/* 6. Our Specialists Section (Trusted Medical Experts Behind the Results) */}
        <section id="specialists" className="scroll-mt-16 pt-5 pb-4 px-4 bg-[#FAFDFC]">
          <div className="text-center mb-4">
            <SectionEyebrow label={isAr ? 'أطباؤنا' : 'Our Specialists'} />
            <h2 className="font-serif text-[23px] font-bold text-[#142621] tracking-tight mt-1.5 [text-wrap:balance]">
              {isAr ? 'نخبة أطباء تجميل الأسنان' : 'Meet Our Aesthetic Experts'}
            </h2>
            <p className="text-[12px] font-medium text-[#3B4F49] mt-1">
              {isAr
                ? 'اضغط على الطبيب لاختياره وعرض خبراته'
                : 'Tap a specialist to highlight & view credentials'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {specialistsList.map((doc) => {
              const isSelected = selectedSpecialistId === doc.id;
              return (
                <div
                  key={doc.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSpecialistId(doc.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSpecialistId(doc.id);
                    }
                  }}
                  className={`relative group flex flex-col items-center text-center p-3 rounded-2xl cursor-pointer transition-none focus-visible:outline-2 focus-visible:outline-[#148367] ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#E3F8EE] to-[#D1F1E3] border-2 border-[#148367] shadow-[0_0_0_3px_rgba(20,131,103,0.2),0_0_24px_5px_rgba(20,131,103,0.5)]'
                      : 'bg-white border border-[#E4EFEA] shadow-[0_8px_20px_-14px_rgba(16,60,48,0.14)] hover:border-[#148367]/60'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute -top-2.5 px-2 py-0.5 rounded-full bg-[#148367] text-white text-[10px] font-bold shadow-xs">
                      {isAr ? 'المختار' : 'Selected'}
                    </span>
                  )}

                  <span
                    className={`relative w-[76px] h-[76px] rounded-full overflow-hidden bg-[#EDF7F3] ${
                      isSelected
                        ? 'border-[2.5px] border-[#148367] shadow-[0_0_18px_rgba(20,131,103,0.5)]'
                        : 'border-2 border-[#D4E8E0] group-hover:border-[#148367]'
                    }`}
                  >
                    <Image
                      src={SPECIALIST_PHOTOS[doc.imagePath] || drSarahImg}
                      alt={`${doc.name}, ${doc.role}`}
                      fill
                      sizes="80px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </span>

                  <span className="text-[13.5px] font-bold text-[#142621] leading-snug mt-2.5">
                    {doc.name}
                  </span>
                  <span className="text-[12px] font-medium text-[#3B4F49] leading-snug mt-0.5">
                    {doc.role}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSpecialistId(doc.id);
                      setActiveSpecialistId(doc.id);
                    }}
                    className={`mt-2 min-h-[30px] px-3 rounded-full text-[11px] font-bold transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#148367] text-white hover:bg-[#0F6D55]'
                        : 'bg-[#F2FAF6] text-[#148367] border border-[#CDE6DC] hover:bg-[#E2F3EC]'
                    }`}
                  >
                    {isAr ? 'السيرة الذاتية' : 'View Bio'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Glowing Selected Specialist Quick Action Bar */}
          <div className="mt-4 rounded-2xl bg-[#ECF9F3] border border-[#9CD7C2] p-3 flex items-center justify-between gap-2 shadow-[0_10px_24px_-14px_rgba(20,131,103,0.35)]">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#148367]">
                {isAr
                  ? `الأخصائي المختار · ${selectedSpecialistObj.experience}`
                  : `Selected Specialist · ${selectedSpecialistObj.experience}`}
              </p>
              <p className="text-[13.5px] font-bold text-[#142621] truncate">
                {selectedSpecialistObj.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openBooking(
                  selectedSpecialistObj.serviceId,
                  isAr
                    ? `استشارة مع ${selectedSpecialistObj.name}`
                    : `Consultation with ${selectedSpecialistObj.name}`,
                )
              }
              className="shrink-0 min-h-[38px] px-3.5 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[12px] font-semibold inline-flex items-center gap-1 transition-colors duration-150"
            >
              <span>{isAr ? 'احجز' : 'Book'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </section>

        {/* 7. Testimonials Carousel (Social Proof From Real Happy Patients) */}
        <section
          id="testimonials"
          className="scroll-mt-16 pt-6 pb-4 px-3 bg-[#FAFDFC]"
        >
          <div className="text-center mb-4">
            <SectionEyebrow label={isAr ? 'آراء مرضانا' : 'What Our Clients Say'} />
            <p className="text-[13px] font-medium text-[#3B4F49] mt-1.5">
              {isAr
                ? 'قصص حقيقية. ابتسامات واثقة.'
                : 'Real stories. Real confidence.'}
            </p>
          </div>

          <div dir="ltr" className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToReview(reviewIndex - 1)}
              aria-label={isAr ? 'الرأي السابق' : 'Previous testimonial'}
              className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:text-[#148367] hover:border-[#148367] transition-colors duration-150 shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={reviewsTrackRef}
              onScroll={handleReviewsScroll}
              className="flex-1 min-w-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar slider-pan-both rounded-2xl bg-white border border-[#E4EFEA] shadow-[0_12px_28px_-14px_rgba(16,60,48,0.16)]"
            >
              {testimonialsList.map((item) => (
                <div
                  key={item.id}
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="w-full shrink-0 snap-center p-3.5 flex items-center gap-3"
                >
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#CBE3DA] bg-[#EAF6F1] shrink-0">
                    <Image
                      src={TESTIMONIAL_PHOTOS[item.photoKey]}
                      alt={item.author}
                      fill
                      sizes="56px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={
                        isAr
                          ? `${item.rating} من 5 نجوم`
                          : `${item.rating} out of 5 stars`
                      }
                    >
                      {Array.from({length: item.rating}).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#148367] text-[#148367]"
                        />
                      ))}
                    </div>
                    <p className="text-[12.5px] leading-[1.48] font-medium text-[#1A2D27] mt-1">
                      {item.quote}
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#3B4F49] mt-1.5">
                      – {item.author} · {item.treatment}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToReview(reviewIndex + 1)}
              aria-label={isAr ? 'الرأي التالي' : 'Next testimonial'}
              className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:text-[#148367] hover:border-[#148367] transition-colors duration-150 shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3.5">
            {testimonialsList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToReview(idx)}
                aria-label={
                  isAr ? `عرض رأي ${item.author}` : `View review by ${item.author}`
                }
                className={`h-2 rounded-full transition-colors duration-150 ${
                  reviewIndex === idx ? 'w-5 bg-[#148367]' : 'w-2 bg-[#CBE0D8]'
                }`}
              />
            ))}
          </div>
        </section>

        {/* 8. About SmileAura Section (Clinic Comfort & Luxury Environment) */}
        <section
          id="about"
          className="scroll-mt-16 mt-4 pt-5 pb-6 px-4 bg-gradient-to-b from-[#FAFDFC] via-[#EFF7F4] to-[#E8F4EF]"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#D8EAE3] shadow-[0_14px_30px_-14px_rgba(16,60,48,0.18)] aspect-[16/9]">
            <Image
              src={clinicSuiteImg}
              alt={
                isAr
                  ? 'غرفة علاج أسنان فاخرة ومضيئة في عيادة سمايل أورا'
                  : 'Sunlit luxury dental treatment room at SmileAura Dental Clinic'
              }
              fill
              sizes="380px"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 w-11 h-11 rounded-2xl bg-[#EEF8F4]/95 border border-[#CBE3DA] flex items-center justify-center text-[#148367] shadow-sm"
            >
              <Smile className="w-5 h-5" strokeWidth={1.9} />
            </div>
          </div>

          <div className="mt-5 text-center">
            <SectionEyebrow label={isAr ? 'عن سمايل أورا' : 'About SmileAura'} />
            {isAr ? (
              <h2 className="font-serif text-[26px] leading-[1.18] font-bold text-[#142621] mt-1.5 [text-wrap:balance]">
                ابتسامتك،
                <span className="block font-bold text-[#148367]">
                  أولويتنا دائماً.
                </span>
              </h2>
            ) : (
              <h2 className="font-serif text-[27px] leading-[1.12] font-bold text-[#142621] mt-1.5 [text-wrap:balance]">
                Your Smile,
                <span className="block">
                  Our{' '}
                  <span className="italic font-medium text-[#148367]">
                    Priority.
                  </span>
                </span>
              </h2>
            )}

            <p className="text-[13.5px] leading-[1.58] font-medium text-[#2E423C] max-w-[320px] mx-auto mt-2.5">
              {isAr
                ? 'نجمع بين الخبرة الطبية وأحدث التقنيات الرقمية والرعاية الشخصية لنمنحك أفضل ابتسامة.'
                : 'We combine expertise, advanced technology and personalized care to bring out your best.'}
            </p>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_10px_22px_-8px_rgba(20,131,103,0.45)] transition-colors duration-150 whitespace-nowrap"
              >
                <span>{isAr ? 'اعرف المزيد' : 'Learn More'}</span>
                <ArrowRight
                  className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`}
                  strokeWidth={2.2}
                />
              </button>
            </div>
          </div>
        </section>

        {/* 9. Tilted Stacked Swipeable Clinic Gallery (Inside Look at Our Clinic) */}
        <ClinicGallerySection lang={lang} />

        {/* 10. Our Pricing Section (Transparent Affordable Packages Right After Full Proof) */}
        <section id="pricing" className="scroll-mt-16 pt-6 pb-2 bg-[#FAFDFC]">
          <div className="text-center mb-2 px-4">
            <SectionEyebrow label={isAr ? 'أسعارنا' : 'Our Pricing'} />
            <h2 className="font-serif text-[22px] font-bold text-[#142621] tracking-tight mt-1.5 [text-wrap:balance]">
              {isAr
                ? 'باقات واضحة لجمال ابتسامتك'
                : 'Affordable Care for Natural Beauty'}
            </h2>
            <div className="mt-2.5 flex items-center justify-between">
              <p className="text-[12px] font-medium text-[#3B4F49]">
                {isAr
                  ? 'اضغط على الباقة لاختيارها فوراً'
                  : 'Tap a package to glow & select'}
              </p>
              <div dir="ltr" className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => slidePricing(-1)}
                  aria-label="Scroll pricing packages left"
                  className="min-h-[36px] min-w-[36px] rounded-full bg-white border border-[#DCECE6] flex items-center justify-center text-[#374B45] hover:border-[#148367] hover:text-[#148367] transition-colors duration-150"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => slidePricing(1)}
                  aria-label="Scroll pricing packages right"
                  className="min-h-[36px] min-w-[36px] rounded-full bg-white border border-[#DCECE6] flex items-center justify-center text-[#374B45] hover:border-[#148367] hover:text-[#148367] transition-colors duration-150"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={pricingTrackRef}
            dir="ltr"
            className="flex gap-3.5 overflow-x-auto no-scrollbar slider-pan-both px-[calc(50%-107px)] pt-5 pb-9"
          >
            {pricingList.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <div
                  key={tier.id}
                  ref={(el) => {
                    pricingCardRefs.current[tier.id] = el;
                  }}
                  dir={isAr ? 'rtl' : 'ltr'}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setSelectedTierId(tier.id);
                    centerPricingCard(tier.id, 'smooth');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedTierId(tier.id);
                      centerPricingCard(tier.id, 'smooth');
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`relative min-w-[214px] w-[214px] shrink-0 rounded-2xl p-3 flex flex-col justify-between text-start cursor-pointer bg-white transition-none focus-visible:outline-2 focus-visible:outline-[#148367] ${
                    isSelected
                      ? 'border-2 border-[#148367] shadow-[0_0_0_3px_rgba(20,131,103,0.18),0_0_24px_6px_rgba(20,131,103,0.52)]'
                      : 'border border-[#DCECE6] shadow-[0_8px_20px_-12px_rgba(16,60,48,0.12)] hover:border-[#8BC9B5]'
                  }`}
                >
                  {tier.badge && (
                    <span
                      className={`absolute -top-3 ${
                        isAr ? 'right-3.5' : 'left-3.5'
                      } z-10 bg-[#148367] text-white text-[10.5px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm`}
                    >
                      {tier.badge}
                    </span>
                  )}

                  <div>
                    {/* Service Photograph Header inside Pricing Card */}
                    <div className="relative h-[88px] w-full rounded-xl overflow-hidden bg-[#EAF5F0] mb-2.5 border border-[#D4E9E0]">
                      <Image
                        src={SERVICE_PHOTOS[tier.serviceId]}
                        alt={tier.name}
                        fill
                        sizes="214px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-center"
                      />
                      {isSelected && (
                        <span
                          className={`absolute top-1.5 ${
                            isAr ? 'left-1.5' : 'right-1.5'
                          } px-2 py-0.5 rounded-full bg-[#148367] text-white text-[10px] font-bold inline-flex items-center gap-1 shadow-sm`}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.8} />
                          <span>{isAr ? 'مختارة' : 'Active'}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-[14.5px] font-bold text-[#142621] leading-tight">
                      {tier.name}
                    </h3>

                    <div className="flex items-baseline gap-1 mt-1">
                      <span
                        dir="ltr"
                        className="text-[24px] font-extrabold text-[#148367] leading-none tabular-nums"
                      >
                        {tier.price}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#3B4F49]">
                        {tier.unit}
                      </span>
                    </div>

                    <p className="text-[11.5px] leading-[1.38] font-medium text-[#354A44] mt-1.5">
                      {tier.summary}
                    </p>

                    <ul className="mt-2.5 pt-2 border-t border-[#CBE4DA] space-y-1.5">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-1.5 text-[11.5px] font-medium text-[#1F342E]"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[#148367] shrink-0 mt-0.5"
                            strokeWidth={2.4}
                          />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTierId(tier.id);
                      openBooking(
                        tier.serviceId,
                        `${tier.name} (${tier.price})`,
                      );
                    }}
                    className={`mt-3.5 w-full min-h-[40px] px-3 rounded-full text-[12px] font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#148367] hover:bg-[#0F6D55] text-white shadow-[0_8px_18px_-4px_rgba(20,131,103,0.52)]'
                        : 'bg-[#F5FBF8] hover:bg-[#E7F5EF] text-[#148367] border border-[#148367]'
                    }`}
                  >
                    <span>{isAr ? 'احجز الباقة' : 'Book Now'}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`}
                      strokeWidth={2.2}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. Peak Conversion Callout Banner (50/50 Dental Transformation Cutout Split) */}
        <section
          aria-label={isAr ? 'احجز استشارة الابتسامة' : 'Transform your smile callout'}
          className="px-4 pt-1 pb-2"
        >
          <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#EAF8F1] via-[#DFEFE7] to-[#D4EDE0] border border-[#CBE3DA] shadow-[0_14px_34px_-16px_rgba(16,60,48,0.16)] grid grid-cols-2 items-stretch min-h-[246px]">
            <div className="relative z-10 p-4 py-5 flex flex-col justify-center">
              <h2 className="font-serif font-bold text-[19px] leading-[1.2] text-[#142621] [text-wrap:balance]">
                {isAr
                  ? 'هل أنت مستعد لتغيير ابتسامتك؟'
                  : 'Ready to Transform Your Smile?'}
              </h2>
              <p className="text-[12px] leading-[1.5] font-medium text-[#2A3D37] mt-2">
                {isAr
                  ? 'احجز موعدك اليوم وابدأ أولى خطواتك نحو ابتسامة أكثر إشراقاً وثقة.'
                  : 'Book your appointment today and take the first step towards a more confident you.'}
              </p>
              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="min-h-[42px] px-4 py-2 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shadow-[0_10px_20px_-8px_rgba(20,131,103,0.48)] transition-colors duration-150"
                >
                  <span>{isAr ? 'احجز موعداً الآن' : 'Book Appointment'}</span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`}
                    strokeWidth={2.2}
                  />
                </button>
              </div>
            </div>

            <div className="relative min-h-[246px] overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  maskImage: isAr
                    ? 'linear-gradient(to left, transparent 0%, black 22%, black 100%)'
                    : 'linear-gradient(to right, transparent 0%, black 22%, black 100%)',
                  WebkitMaskImage: isAr
                    ? 'linear-gradient(to left, transparent 0%, black 22%, black 100%)'
                    : 'linear-gradient(to right, transparent 0%, black 22%, black 100%)',
                }}
              >
                <Image
                  src={ctaSmileImg}
                  alt={
                    isAr
                      ? 'طبيبة تجميل الأسنان تحمل قالب تقويم شفاف ومرآة فحص في عيادة سمايل أورا'
                      : 'SmileAura cosmetic dentist holding clear aligner tray and dental mirror'
                  }
                  fill
                  sizes="220px"
                  referrerPolicy="no-referrer"
                  className={`object-cover object-[50%_12%] contrast-[1.03] saturate-[1.04] ${
                    isAr ? '-scale-x-100' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 12. Frequently Asked Questions Section */}
        <section
          id="faq"
          className="scroll-mt-16 mt-4 pt-6 pb-10 px-4 bg-gradient-to-b from-[#FAFDFC] via-[#EFF7F4] to-[#E6F2ED]"
        >
          <h2 className="font-serif text-[22px] font-bold text-[#142621] text-center mb-4">
            {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h2>

          <div className="space-y-2.5">
            {faqList.filter((item) => showAllFaqs || item.featured).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-[#DFECE7] shadow-[0_6px_18px_-12px_rgba(16,60,48,0.12)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-start focus-visible:outline-2 focus-visible:outline-[#148367]"
                  >
                    <span className="text-[13.5px] font-semibold text-[#142621]">
                      {faq.question}
                    </span>
                    <span className="text-[#148367] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={2.2} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2.2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{opacity: 0, y: -4}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        transition={{duration: 0.14}}
                        className="px-3.5 pb-3.5 text-[12.5px] leading-relaxed text-[#2E423C] border-t border-[#F0F7F4] pt-2.5"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowAllFaqs((prev) => !prev)}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_10px_20px_-8px_rgba(20,131,103,0.45)] transition-colors duration-150"
            >
              <span>
                {showAllFaqs
                  ? isAr
                    ? 'عرض أسئلة أقل'
                    : 'Show Fewer FAQs'
                  : isAr
                    ? 'عرض جميع الأسئلة'
                    : 'View All FAQs'}
              </span>
              <ArrowRight
                className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`}
                strokeWidth={2.2}
              />
            </button>
          </div>
        </section>

        {/* 13. Visit Our Clinic Card (Working Hours + Real Interactive Map + Glassmorphic WhatsApp CTA) */}
        <section id="contact" className="scroll-mt-16 px-4 -mt-5 relative z-20">
          <div className="bg-white rounded-2xl border border-[#E4EFEA] shadow-[0_16px_36px_-14px_rgba(16,60,48,0.18)] p-4 space-y-3.5">
            <div className="grid grid-cols-[1.18fr_1fr] gap-3 items-stretch">
              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-[20px] font-bold text-[#142621] leading-tight">
                    {isAr ? 'زيارة العيادة' : 'Visit Our Clinic'}
                  </h2>
                  <p className="text-[12px] font-medium text-[#3B4F49] mt-0.5 mb-2.5">
                    {isAr
                      ? 'احجز زيارتك أو تواصل معنا مباشرة.'
                      : 'Book your visit or get in touch.'}
                  </p>
                </div>

                <div className="space-y-2 text-[12px] font-medium text-[#1C302A]">
                  <button
                    type="button"
                    onClick={() => setDirectionsOpen(true)}
                    className="flex items-start gap-2 text-start hover:text-[#148367] transition-colors duration-150"
                  >
                    <MapPin className="w-4 h-4 text-[#148367] shrink-0 mt-0.5" />
                    <span className="leading-[1.35]">
                      {clinicInfo.shortAddress}
                    </span>
                  </button>

                  <a
                    href={clinicInfo.phoneHref}
                    className="flex items-center gap-2 hover:text-[#148367] transition-colors duration-150 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#148367] shrink-0" />
                    <span dir="ltr">{clinicInfo.phoneDisplay}</span>
                  </a>

                  <a
                    href={`mailto:${clinicInfo.email}`}
                    className="flex items-center gap-2 hover:text-[#148367] transition-colors duration-150 truncate"
                  >
                    <Mail className="w-4 h-4 text-[#148367] shrink-0" />
                    <span dir="ltr" className="truncate">
                      {clinicInfo.email}
                    </span>
                  </a>

                  <div className="flex items-start gap-2 pt-0.5">
                    <Clock className="w-4 h-4 text-[#148367] shrink-0 mt-0.5" />
                    <span className="leading-[1.35] text-[#142621] font-semibold">
                      {clinicInfo.hours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Pan/Zoom Clinic Map */}
              <div className="min-h-[168px] h-full">
                <InteractiveClinicMap
                  lang={lang}
                  mode="compact"
                  onExpand={() => setDirectionsOpen(true)}
                />
              </div>
            </div>

            {/* Glassmorphic WhatsApp Contact Button */}
            <button
              type="button"
              onClick={() => setWhatsappOpen(true)}
              className="w-full min-h-[44px] px-4 rounded-full bg-[#25D366]/14 hover:bg-[#25D366]/24 backdrop-blur-xs border border-[#25D366]/45 text-[#0E5E47] text-[13px] font-bold flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_20px_-10px_rgba(37,211,102,0.45)] transition-colors duration-150"
            >
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#1FA855] text-white flex items-center justify-center shadow-xs">
                  <WhatsAppIcon size="sm" />
                </span>
                <span>
                  {isAr ? 'راسلنا على الواتساب' : 'Message Us on WhatsApp'}
                </span>
              </span>
              <span className="text-[11.5px] font-semibold text-[#11765C] inline-flex items-center gap-1">
                <span>{isAr ? 'رد فوري' : 'Instant Reply'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </span>
            </button>
          </div>
        </section>

        {/* 14. Cleanly Spaced Footer with Single Smooth Wave & WhatsApp Contact */}
        <footer className="relative mt-10 text-white">
          <div className="w-full overflow-hidden bg-[#FAFDFC] leading-none">
            <svg
              aria-hidden="true"
              viewBox="0 0 412 44"
              preserveAspectRatio="none"
              className="block w-full h-[44px]"
            >
              <path
                d="M0,22 C110,44 295,2 412,22 L412,44 L0,44 Z"
                fill="#15876A"
              />
            </svg>
          </div>

          <div className="relative bg-gradient-to-b from-[#15876A] via-[#11745A] to-[#0B5945] px-4 pt-3 pb-11">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('hero')}
                  className={`flex items-center gap-2 ${
                    isAr ? 'text-right' : 'text-left'
                  } shrink-0`}
                >
                  <span className="w-9 h-9 rounded-xl bg-white/95 flex items-center justify-center text-[#148367] shadow-xs">
                    <Smile className="w-5 h-5" strokeWidth={2.1} />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-serif font-bold text-[15.5px] leading-none text-white tracking-tight">
                      {isAr ? 'سمايل أورا' : 'SmileAura'}
                    </span>
                    <span className="text-[11px] font-medium text-[#DFF5EC] leading-none mt-1">
                      {isAr ? 'عيادة طب الأسنان' : 'Dental Clinic'}
                    </span>
                  </span>
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SmileAura on WhatsApp"
                    className="w-8 h-8 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white hover:text-[#148367] flex items-center justify-center transition-colors duration-150"
                  >
                    <WhatsAppIcon size="sm" />
                  </a>
                  {[
                    {label: 'Instagram', icon: Instagram, href: '#contact'},
                    {label: 'Facebook', icon: Facebook, href: '#contact'},
                    {label: 'YouTube', icon: Youtube, href: '#contact'},
                    {label: 'TikTok', icon: Music2, href: '#contact'},
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={`SmileAura on ${social.label}`}
                        className="w-8 h-8 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white hover:text-[#148367] flex items-center justify-center transition-colors duration-150"
                      >
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="h-px bg-white/20 my-4" />

              <nav
                aria-label={isAr ? 'روابط التذييل' : 'Footer navigation'}
                className="flex items-center justify-between flex-wrap gap-x-2.5 gap-y-2 text-[12px] font-semibold text-white/95"
              >
                {(isAr
                  ? [
                      {id: 'hero', label: 'الرئيسية'},
                      {id: 'services', label: 'خدماتنا'},
                      {id: 'before-after', label: 'النتائج'},
                      {id: 'gallery', label: 'المعرض'},
                      {id: 'pricing', label: 'الأسعار'},
                      {id: 'faq', label: 'الأسئلة'},
                      {id: 'contact', label: 'تواصل معنا'},
                    ]
                  : [
                      {id: 'hero', label: 'Home'},
                      {id: 'services', label: 'Services'},
                      {id: 'before-after', label: 'Results'},
                      {id: 'gallery', label: 'Gallery'},
                      {id: 'pricing', label: 'Pricing'},
                      {id: 'faq', label: 'FAQ'},
                      {id: 'contact', label: 'Contact'},
                    ]
                ).map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-[#B9F2DC] transition-colors duration-150 py-1"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-4 text-center space-y-1.5">
                <p className="text-[11.5px] font-medium text-[#E5F7F0]">
                  {isAr
                    ? '© 2026 عيادة سمايل أورا للأسنان. جميع الحقوق محفوظة.'
                    : '© 2026 SmileAura Dental Clinic. All rights reserved.'}
                </p>
                <div className="flex items-center justify-center gap-2.5 text-[11.5px] font-medium text-[#E5F7F0]">
                  <button
                    type="button"
                    onClick={() => setLegalTopic('privacy')}
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
                  </button>
                  <span aria-hidden="true">|</span>
                  <button
                    type="button"
                    onClick={() => setLegalTopic('terms')}
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    {isAr ? 'شروط الاستخدام' : 'Terms of Service'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Desktop Companion Card: Scannable Real QR Code to Open Directly on Smartphone */}
      <DesktopQrCompanion lang={lang} onBookClick={() => openBooking()} />

      {/* Floating Pure Circular Real WhatsApp Button (Aligned to Phone Frame) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center sm:px-3 md:px-4 min-[660px]:gap-4 lg:gap-8">
        <div className="w-full sm:max-w-[396px] lg:max-w-[412px] shrink-0 px-4 flex justify-end">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              isAr ? 'تواصل مع سمايل أورا عبر واتساب' : 'Chat with SmileAura on WhatsApp'
            }
            className="pointer-events-auto w-[54px] h-[54px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] border-2 border-white text-white shadow-[0_6px_16px_rgba(0,0,0,0.2)] flex items-center justify-center transition-transform duration-150 hover:scale-105"
          >
            <WhatsAppIcon size="lg" />
          </a>
        </div>
        <div
          aria-hidden="true"
          className="hidden min-[660px]:block min-[660px]:w-[224px] md:w-[250px] lg:w-[270px] shrink-0"
        />
      </div>

      {/* Interactive Drawers & Modals */}
      <NavigationDrawer
        open={menuOpen}
        lang={lang}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
        onBookClick={() => openBooking()}
      />

      <ServiceDetailSheet
        service={activeService}
        lang={lang}
        onClose={() => setActiveServiceId(null)}
        onBookService={(serviceId) => openBooking(serviceId)}
      />

      <SpecialistBioSheet
        specialist={activeSpecialist}
        lang={lang}
        onClose={() => setActiveSpecialistId(null)}
        onBookWithDoctor={(serviceId, doctorLabel) =>
          openBooking(
            serviceId,
            isAr
              ? `استشارة مع ${doctorLabel}`
              : `Consultation with ${doctorLabel}`,
          )
        }
      />

      <VideoTourModal
        open={videoOpen}
        lang={lang}
        onClose={() => setVideoOpen(false)}
        onBookClick={() => openBooking()}
      />

      <AboutDetailSheet
        open={aboutOpen}
        lang={lang}
        onClose={() => setAboutOpen(false)}
        onBookClick={() => openBooking()}
      />

      <DirectionsSheet
        open={directionsOpen}
        lang={lang}
        onClose={() => setDirectionsOpen(false)}
        onBookClick={() => openBooking()}
      />

      <WhatsAppBookingSheet
        open={whatsappOpen}
        lang={lang}
        onClose={() => setWhatsappOpen(false)}
      />

      <LegalSheet
        topic={legalTopic}
        lang={lang}
        onClose={() => setLegalTopic(null)}
      />

      <BookingSheet
        open={bookingState.open}
        lang={lang}
        initialServiceId={bookingState.serviceId}
        initialPlanLabel={bookingState.planLabel}
        onClose={() => setBookingState({open: false})}
      />
    </main>
  );
}
