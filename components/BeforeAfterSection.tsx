'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  type ClinicalPhotoKey,
  type ServicePhotoKey,
} from '@/lib/clinic-data';
import {AR_BEFORE_AFTER_CASES, type Locale} from '@/lib/clinic-i18n';
import beforeDecayedMolarImg from '@/src/assets/images/before_decayed_molar_1797548321639.jpg';
import beforeFracturedMolarImg from '@/src/assets/images/before_fractured_molar_1797548319528.jpg';
import afterCleanMolarImg from '@/src/assets/images/after_clean_molar_1797548301103.jpg';
import beforeTartarSameImg from '@/src/assets/images/before_tartar_same_1797548303038.jpg';
import beforeYellowSameImg from '@/src/assets/images/before_yellow_same_1797548302396.jpg';
import afterBrightSmileImg from '@/src/assets/images/after_bright_smile_1797547772865.jpg';
import beforeChippedSameImg from '@/src/assets/images/before_chipped_same_1797548305559.jpg';
import afterPerfectArchImg from '@/src/assets/images/after_perfect_arch_1797547771728.jpg';
import beforeVeneersSmileImg from '@/src/assets/images/before_veneers_smile_1797548322155.jpg';
import beforeBracesCrowdingImg from '@/src/assets/images/before_braces_crowding_1797548336270.jpg';
import afterVeneersImg from '@/src/assets/images/service_cosmetic_veneers_1797547755589.jpg';
import beforeOrthoSpacingImg from '@/src/assets/images/before_ortho_spacing_1797548356125.jpg';
import beforeMissingToothImg from '@/src/assets/images/before_missing_tooth_1797548320070.jpg';
import beforeDullStainsImg from '@/src/assets/images/before_dull_stains_1797548356915.jpg';
import afterImplantCrownImg from '@/src/assets/images/after_implant_crown_1797548302529.jpg';

const CLINICAL_PHOTOS: Record<ClinicalPhotoKey, typeof beforeDecayedMolarImg> = {
  beforeDecayedMolar: beforeDecayedMolarImg,
  beforeFracturedMolar: beforeFracturedMolarImg,
  afterCleanMolar: afterCleanMolarImg,
  beforeTartarSame: beforeTartarSameImg,
  beforeYellowSame: beforeYellowSameImg,
  afterBrightSmile: afterBrightSmileImg,
  beforeChippedSame: beforeChippedSameImg,
  afterPerfectArch: afterPerfectArchImg,
  beforeVeneersSmile: beforeVeneersSmileImg,
  beforeBracesCrowding: beforeBracesCrowdingImg,
  afterVeneers: afterVeneersImg,
  beforeOrthoSpacing: beforeOrthoSpacingImg,
  beforeMissingTooth: beforeMissingToothImg,
  beforeDullStains: beforeDullStainsImg,
  afterImplantCrown: afterImplantCrownImg,
};

const SERVICE_FILTERS: Record<
  Locale,
  {id: 'all' | ServicePhotoKey; label: string}[]
> = {
  en: [
    {id: 'all', label: 'All Cases (10)'},
    {id: 'general', label: 'General'},
    {id: 'cosmetic', label: 'Cosmetic'},
    {id: 'orthodontics', label: 'Braces'},
    {id: 'implants', label: 'Implants'},
    {id: 'whitening', label: 'Whitening'},
  ],
  ar: [
    {id: 'all', label: 'كل الحالات (10)'},
    {id: 'general', label: 'عام'},
    {id: 'cosmetic', label: 'تجميل'},
    {id: 'orthodontics', label: 'تقويم'},
    {id: 'implants', label: 'زراعة'},
    {id: 'whitening', label: 'تبييض'},
  ],
};

export default function BeforeAfterSection({
  lang = 'en',
  onBookCase,
}: {
  lang?: Locale;
  onBookCase: (serviceId: ServicePhotoKey, planLabel: string) => void;
}) {
  const isAr = lang === 'ar';
  const casesSource = isAr ? AR_BEFORE_AFTER_CASES : BEFORE_AFTER_CASES;

  const [activeFilter, setActiveFilter] = useState<'all' | ServicePhotoKey>(
    'all',
  );
  const [activeCaseId, setActiveCaseId] = useState<string>(
    BEFORE_AFTER_CASES[0].id,
  );
  const [splitPercent, setSplitPercent] = useState<number>(50);

  const visibleCases =
    activeFilter === 'all'
      ? casesSource
      : casesSource.filter((c) => c.serviceId === activeFilter);

  const activeCaseIndex = Math.max(
    0,
    visibleCases.findIndex((c) => c.id === activeCaseId),
  );
  const currentCase = visibleCases[activeCaseIndex] || visibleCases[0];

  const handleSelectFilter = (filterId: 'all' | ServicePhotoKey) => {
    setActiveFilter(filterId);
    const matching =
      filterId === 'all'
        ? casesSource
        : casesSource.filter((c) => c.serviceId === filterId);
    if (matching.length > 0) {
      setActiveCaseId(matching[0].id);
      setSplitPercent(50);
    }
  };

  const stepCase = (dir: -1 | 1) => {
    const nextIdx =
      (activeCaseIndex + dir + visibleCases.length) % visibleCases.length;
    setActiveCaseId(visibleCases[nextIdx].id);
    setSplitPercent(50);
  };

  return (
    <section
      id="before-after"
      className="scroll-mt-16 pt-7 pb-4 bg-gradient-to-b from-[#FAFDFC] via-[#F2F9F6] to-[#FAFDFC]"
    >
      <div className="text-center mb-3.5 px-4">
        <div className="flex items-center justify-center gap-2.5">
          <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
          <span className="text-[12.5px] font-semibold text-[#334A43] tracking-wide">
            {isAr ? 'قبل وبعد' : 'Before & After'}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
        </div>
        <h2 className="font-serif text-[23px] font-bold text-[#142621] tracking-tight mt-1.5 [text-wrap:balance]">
          {isAr ? '10 حالات تحوّل حقيقية' : '10 Real Smile Transformations'}
        </h2>
        <p className="text-[12.5px] font-medium text-[#3B4F49] mt-1">
          {isAr
            ? 'نفس السن ونفس الابتسامة — مرّر السهم لمقارنة النتيجة'
            : 'Same tooth & same smile — slide to compare real treatment results'}
        </p>
      </div>

      {/* Horizontal Filter Tabs by Service */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar slider-pan-both px-4 pb-3">
        {SERVICE_FILTERS[lang].map((tab) => {
          const active = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectFilter(tab.id)}
              className={`min-h-[38px] px-3.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 ${
                active
                  ? 'bg-[#148367] border-[#148367] text-white shadow-[0_6px_14px_-6px_rgba(20,131,103,0.45)]'
                  : 'bg-white border-[#DCECE6] text-[#2B3E38] hover:border-[#148367]/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Flanking Arrows Around Interactive Split Comparison */}
      <div dir="ltr" className="px-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => stepCase(-1)}
          aria-label={isAr ? 'الحالة السابقة' : 'Previous transformation case'}
          className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:text-[#148367] hover:border-[#148367] transition-colors duration-150 shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 min-w-0 bg-white rounded-[22px] border border-[#DCECE6] shadow-[0_14px_34px_-16px_rgba(16,60,48,0.16)] overflow-hidden">
          {/* Interactive Before / After Visual Stage */}
          <div className="relative aspect-[16/10] w-full bg-[#EAF4EF] select-none overflow-hidden">
            {/* After Layer */}
            <Image
              src={CLINICAL_PHOTOS[currentCase.afterPhotoKey]}
              alt={`After ${currentCase.title}`}
              fill
              sizes="320px"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />

            {/* Before Layer (Exact Same Subject Clipped Left Portion) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{clipPath: `inset(0 ${100 - splitPercent}% 0 0)`}}
            >
              <Image
                src={CLINICAL_PHOTOS[currentCase.beforePhotoKey]}
                alt={`Before ${currentCase.title}`}
                fill
                sizes="320px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            {/* Split Divider & Drag Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
              style={{left: `${splitPercent}%`}}
            >
              <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#148367] text-[#148367] shadow-lg flex items-center justify-center">
                <MoveHorizontal className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              aria-label={`Compare before and after for ${currentCase.title}`}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 slider-pan-both"
            />

            <span className="pointer-events-none absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-[#142621]/78 text-white text-[10.5px] font-bold">
              {isAr ? 'قبل' : 'Before'}
            </span>
            <span className="pointer-events-none absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-[#148367]/92 text-white text-[10.5px] font-bold">
              {isAr ? 'بعد' : 'After'}
            </span>
            <span className="pointer-events-none absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-full bg-white/92 text-[#142621] text-[10px] font-bold tabular-nums shadow-xs">
              {isAr
                ? `حالة ${currentCase.caseNumber} · ${currentCase.duration}`
                : `Case ${currentCase.caseNumber} · ${currentCase.duration}`}
            </span>
          </div>

          <div dir={isAr ? 'rtl' : 'ltr'} className="p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {[
                  {label: isAr ? 'قبل' : 'Before', val: 90},
                  {label: '50 / 50', val: 50},
                  {label: isAr ? 'بعد' : 'After', val: 10},
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSplitPercent(preset.val)}
                    className={`min-h-[30px] px-2.5 rounded-full text-[11px] font-bold border transition-colors duration-150 ${
                      Math.abs(splitPercent - preset.val) < 8
                        ? 'bg-[#E9F7F1] border-[#148367] text-[#148367]'
                        : 'bg-[#F7FBF9] border-[#DCECE6] text-[#3B4F49]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-bold text-[#354A44] tabular-nums">
                {activeCaseIndex + 1} / {visibleCases.length}
              </span>
            </div>

            <div>
              <p className="text-[11px] font-bold text-[#148367] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{currentCase.serviceLabel}</span>
              </p>
              <h3 className="font-serif text-[16px] font-bold text-[#142621] leading-snug mt-0.5">
                {currentCase.title}
              </h3>

              <div className="grid grid-cols-2 gap-1.5 mt-2 text-[11px]">
                <div className="rounded-xl bg-[#F7FAF8] border border-[#E3EFEA] p-2">
                  <p className="font-bold text-[#465B54]">
                    {isAr ? 'قبل' : 'Before'}
                  </p>
                  <p className="text-[#2E423C] mt-0.5 leading-snug">
                    {currentCase.beforeNote}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EDF8F3] border border-[#C7E6D9] p-2">
                  <p className="font-bold text-[#148367]">
                    {isAr ? 'بعد' : 'After'}
                  </p>
                  <p className="text-[#142621] font-medium mt-0.5 leading-snug">
                    {currentCase.afterNote}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onBookCase(currentCase.serviceId, currentCase.title)
              }
              className="w-full min-h-[40px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 shadow-[0_10px_20px_-8px_rgba(20,131,103,0.45)] transition-colors duration-150"
            >
              <span>
                {isAr ? 'احجز نتيجة مماثلة' : 'Book Similar Result'}
              </span>
              <ArrowRight
                className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => stepCase(1)}
          aria-label={isAr ? 'الحالة التالية' : 'Next transformation case'}
          className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:text-[#148367] hover:border-[#148367] transition-colors duration-150 shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 10-Case Quick Thumbnail Strip */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar slider-pan-both px-4 pt-3 pb-2">
        {visibleCases.map((item) => {
          const isSelected = item.id === currentCase.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveCaseId(item.id);
                setSplitPercent(50);
              }}
              className={`shrink-0 w-[134px] rounded-xl p-1.5 border ${
                isAr ? 'text-right' : 'text-left'
              } transition-colors duration-150 ${
                isSelected
                  ? 'bg-[#E6F8F0] border-2 border-[#148367] shadow-[0_0_16px_rgba(20,131,103,0.34)]'
                  : 'bg-white border-[#DCECE6] hover:border-[#148367]/60'
              }`}
            >
              <div className="relative h-14 w-full rounded-lg overflow-hidden bg-[#EAF4EF]">
                <Image
                  src={CLINICAL_PHOTOS[item.beforePhotoKey]}
                  alt={`Case ${item.caseNumber}: ${item.title}`}
                  fill
                  sizes="134px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#142621]/75 text-white text-[9.5px] font-bold tabular-nums">
                  #{item.caseNumber}
                </span>
              </div>
              <p className="text-[11px] font-bold text-[#142621] leading-tight mt-1.5 line-clamp-1">
                {item.title}
              </p>
              <p className="text-[10px] font-semibold text-[#148367] leading-tight mt-0.5">
                {item.serviceLabel}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
