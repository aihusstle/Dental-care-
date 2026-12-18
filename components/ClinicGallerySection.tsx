'use client';

import React, {useState, useRef} from 'react';
import Image from 'next/image';
import {ChevronLeft, ChevronRight, Hand} from 'lucide-react';
import receptionImg from '@/src/assets/images/gallery_luxury_reception_1797548958839.jpg';
import consultImg from '@/src/assets/images/gallery_smile_consult_1797548957997.jpg';
import careSuiteImg from '@/src/assets/images/gallery_care_suite_1797548960039.jpg';
import dentalLabImg from '@/src/assets/images/gallery_dental_lab_1797548959762.jpg';
import patientSmileImg from '@/src/assets/images/gallery_patient_smile_1797548959194.jpg';
import clinicSuiteImg from '@/src/assets/images/about_dental_clinic_1797545733030.jpg';
import generalCareImg from '@/src/assets/images/service_general_care_1797547755721.jpg';
import orthoAlignersImg from '@/src/assets/images/service_ortho_aligners_1797547755619.jpg';
import teethWhiteningImg from '@/src/assets/images/service_teeth_whitening_1797547756907.jpg';
import dentalImplantsImg from '@/src/assets/images/service_dental_implants_1797547755897.jpg';
import {GALLERY_TEXT, type Locale} from '@/lib/clinic-i18n';

const GALLERY_ITEMS = [
  {id: 'gal-1', image: receptionImg},
  {id: 'gal-2', image: consultImg},
  {id: 'gal-3', image: careSuiteImg},
  {id: 'gal-4', image: dentalLabImg},
  {id: 'gal-5', image: patientSmileImg},
  {id: 'gal-6', image: clinicSuiteImg},
  {id: 'gal-7', image: generalCareImg},
  {id: 'gal-8', image: orthoAlignersImg},
  {id: 'gal-9', image: teethWhiteningImg},
  {id: 'gal-10', image: dentalImplantsImg},
];

export default function ClinicGallerySection({
  lang = 'en',
}: {
  lang?: Locale;
}) {
  const isAr = lang === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    axis: 'x' | 'y' | null;
  }>({active: false, startX: 0, startY: 0, axis: null});

  const stepDeck = (dir: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
    setDragX(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      axis: null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.axis) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
        state.axis = 'y';
        state.active = false;
        setIsDragging(false);
        setDragX(0);
        return;
      }
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
        state.axis = 'x';
        setIsDragging(true);
      } else {
        return;
      }
    }

    if (state.axis === 'x') {
      setDragX(dx);
    }
  };

  const handlePointerEnd = () => {
    const state = dragStateRef.current;
    if (state.axis === 'x') {
      if (dragX <= -48) {
        stepDeck(1);
      } else if (dragX >= 48) {
        stepDeck(-1);
      } else {
        setDragX(0);
      }
    } else {
      setDragX(0);
    }
    dragStateRef.current = {active: false, startX: 0, startY: 0, axis: null};
    setIsDragging(false);
  };

  // Normalized drag progress 0 -> 1 as top card slides sideways to reveal card behind
  const revealRatio = Math.min(1, Math.abs(dragX) / 140);

  // Render top 3 visible cards from the 10-card deck (bottom-most first, front card last)
  const visibleLayers = [2, 1, 0].map((offset) => {
    const itemIndex = (activeIndex + offset) % GALLERY_ITEMS.length;
    return {
      offset,
      itemIndex,
      item: GALLERY_ITEMS[itemIndex],
    };
  });

  return (
    <section
      id="gallery"
      className="scroll-mt-16 pt-6 pb-4 px-4 bg-[#FAFDFC] overflow-hidden"
    >
      <div className="text-center mb-4">
        <div className="flex items-center justify-center gap-2.5">
          <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
          <span className="text-[12.5px] font-semibold text-[#334A43] tracking-wide">
            {isAr ? 'معرض العيادة' : 'Clinic Gallery'}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#BBD6CD]" />
        </div>
        <h2 className="font-serif text-[23px] font-bold text-[#142621] tracking-tight mt-1.5 [text-wrap:balance]">
          {isAr ? 'جولة داخل سمايل أورا' : 'Inside SmileAura Studios'}
        </h2>
        <p className="text-[12.5px] font-medium text-[#3B4F49] mt-1 inline-flex items-center gap-1.5">
          <Hand className="w-3.5 h-3.5 text-[#148367]" />
          <span>
            {isAr
              ? `اسحب باليد لليسار أو اليمين لإظهار الصورة التالية (${activeIndex + 1}/10)`
              : `Swipe sideways to reveal next photo (${activeIndex + 1}/10)`}
          </span>
        </p>
      </div>

      {/* Tilted Stacked Photo Deck */}
      <div dir="ltr" className="relative mx-auto max-w-[348px] pt-2 pb-4">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{touchAction: 'pan-y'}}
          className="relative h-[260px] w-full select-none cursor-grab active:cursor-grabbing"
        >
          {visibleLayers.map(({offset, itemIndex, item}) => {
            let transform = '';
            let zIndex = 10;
            let opacity = 1;

            if (offset === 0) {
              zIndex = 30;
              const tilt = dragX * 0.055;
              const liftY = -Math.min(18, Math.abs(dragX) * 0.08);
              transform = `translate3d(${dragX}px, ${liftY}px, 0) rotate(${tilt}deg)`;
              opacity = Math.max(0.72, 1 - Math.abs(dragX) / 420);
            } else if (offset === 1) {
              zIndex = 20;
              const scale = 0.94 + revealRatio * 0.06;
              const deg = 4.8 * (1 - revealRatio);
              const shiftX = 12 * (1 - revealRatio);
              const shiftY = 8 * (1 - revealRatio);
              transform = `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${deg}deg) scale(${scale})`;
            } else {
              zIndex = 10;
              const scale = 0.88 + revealRatio * 0.06;
              const deg = -5.2 + revealRatio * 0.4;
              const shiftX = -12 * (1 - revealRatio * 0.5);
              const shiftY = 16 - revealRatio * 8;
              transform = `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${deg}deg) scale(${scale})`;
            }

            return (
              <div
                key={item.id}
                style={{
                  zIndex,
                  transform,
                  opacity,
                  transition:
                    isDragging && offset === 0
                      ? 'none'
                      : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
                }}
                className="absolute inset-x-3 top-0 bottom-4 rounded-[24px] overflow-hidden bg-white border-2 border-white shadow-[0_14px_32px_-10px_rgba(15,44,35,0.28)]"
              >
                <Image
                  src={item.image}
                  alt={GALLERY_TEXT[lang][item.id]?.title || ''}
                  fill
                  sizes="330px"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="object-cover object-center pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D211B]/80 via-transparent to-black/10 pointer-events-none"
                />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/92 text-[#142621] text-[10.5px] font-bold tabular-nums shadow-xs">
                  {String(itemIndex + 1).padStart(2, '0')} / 10
                </div>
                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="absolute bottom-3 left-3.5 right-3.5 text-white pointer-events-none"
                >
                  <p className="text-[10.5px] font-bold text-[#7CECC0] uppercase tracking-wider">
                    {GALLERY_TEXT[lang][item.id]?.tag}
                  </p>
                  <p className="font-serif text-[16.5px] font-bold leading-snug">
                    {GALLERY_TEXT[lang][item.id]?.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Arrow & Dot Deck Controls */}
        <div className="mt-2 flex items-center justify-between px-3">
          <button
            type="button"
            onClick={() => stepDeck(-1)}
            aria-label="Previous gallery photo"
            className="min-h-[38px] min-w-[38px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:border-[#148367] hover:text-[#148367] transition-colors duration-150"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setDragX(0);
                }}
                aria-label={`View gallery photo ${idx + 1}`}
                className={`h-1.5 rounded-full transition-colors duration-150 ${
                  activeIndex === idx ? 'w-4 bg-[#148367]' : 'w-1.5 bg-[#CBE0D8]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => stepDeck(1)}
            aria-label="Next gallery photo"
            className="min-h-[38px] min-w-[38px] rounded-full bg-white border border-[#DCECE6] shadow-xs flex items-center justify-center text-[#374B45] hover:border-[#148367] hover:text-[#148367] transition-colors duration-150"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
