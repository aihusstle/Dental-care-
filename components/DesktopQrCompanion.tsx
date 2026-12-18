'use client';

import React, {useEffect, useRef, useState} from 'react';
import QRCode from 'qrcode';
import {
  Smartphone,
  Copy,
  Check,
  Download,
  Calendar,
} from 'lucide-react';
import {CLINIC_INFO} from '@/lib/clinic-data';
import type {Locale} from '@/lib/clinic-i18n';

export default function DesktopQrCompanion({
  lang = 'en',
  onBookClick,
}: {
  lang?: Locale;
  onBookClick: () => void;
}) {
  const isAr = lang === 'ar';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('https://smileaura.clinic');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const liveUrl = window.location.href.split('#')[0];
    const frameId = window.requestAnimationFrame(() => {
      setShareUrl(liveUrl);
    });

    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        liveUrl,
        {
          width: 340,
          margin: 2,
          color: {
            dark: '#142621',
            light: '#FFFFFF',
          },
          errorCorrectionLevel: 'M',
        },
        () => {
          // Rendered cleanly to canvas
        },
      );
    }

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadQr = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = 'smileaura-clinic-qr.png';
    link.click();
  };

  return (
    <aside
      dir={isAr ? 'rtl' : 'ltr'}
      aria-label={isAr ? 'بطاقة رمز QR للهاتف' : 'Mobile QR code showcase'}
      className="hidden min-[660px]:flex flex-col w-[224px] md:w-[250px] lg:w-[270px] shrink-0 sticky top-8 rounded-[28px] bg-white/95 border border-[#D7EAE2] shadow-[0_24px_54px_-18px_rgba(16,60,48,0.18)] p-4 lg:p-5 text-center"
    >
      <div className="inline-flex items-center justify-center gap-1.5 mx-auto px-3 py-1 rounded-full bg-[#EDF8F3] border border-[#CBE4DA] text-[#148367] text-[10.5px] lg:text-[11px] font-bold">
        <Smartphone className="w-3.5 h-3.5" strokeWidth={2.2} />
        <span>{isAr ? 'تجربة مخصصة للهاتف' : 'Mobile-First Experience'}</span>
      </div>

      <h2 className="font-serif text-[18px] lg:text-[20px] font-bold text-[#142621] leading-snug mt-3">
        {isAr ? 'افتح الصفحة على هاتفك' : 'Open Directly on Your Phone'}
      </h2>
      <p className="text-[11.5px] lg:text-[12px] text-[#3B4F49] leading-relaxed mt-1">
        {isAr
          ? 'وجّه كاميرا هاتفك نحو الرمز لفتحها فوراً، أو تصفح مباشرة داخل شاشة العرض.'
          : 'Point your phone camera at the QR code below, or scroll & test directly inside the screen.'}
      </p>

      {/* Real Scannable QR Code Canvas */}
      <div className="mt-3.5 mx-auto p-2.5 lg:p-3 rounded-2xl bg-white border-2 border-[#DCECE6] shadow-xs inline-flex items-center justify-center">
        <canvas
          ref={canvasRef}
          aria-label="QR code to open SmileAura clinic page on your smartphone"
          className="w-[146px] h-[146px] md:w-[160px] md:h-[160px] lg:w-[172px] lg:h-[172px] rounded-lg block"
        />
      </div>

      <p
        dir="ltr"
        className="text-[11px] font-semibold text-[#148367] mt-2.5 truncate px-2 tabular-nums"
      >
        {CLINIC_INFO.phoneDisplay}
      </p>

      {/* Utility Actions: Copy Link + Download Print-Ready QR */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 lg:gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[36px] lg:min-h-[38px] px-2 rounded-xl bg-[#F4FAF7] hover:bg-[#E7F5EF] border border-[#CBE4DA] text-[#142621] text-[11px] lg:text-[11.5px] font-semibold inline-flex items-center justify-center gap-1 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#148367]" strokeWidth={2.4} />
              <span className="text-[#148367]">
                {isAr ? 'تم النسخ' : 'Copied'}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#148367]" />
              <span>{isAr ? 'نسخ الرابط' : 'Copy Link'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownloadQr}
          className="min-h-[36px] lg:min-h-[38px] px-2 rounded-xl bg-[#F4FAF7] hover:bg-[#E7F5EF] border border-[#CBE4DA] text-[#142621] text-[11px] lg:text-[11.5px] font-semibold inline-flex items-center justify-center gap-1 transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-[#148367]" />
          <span>{isAr ? 'حفظ QR' : 'Save QR'}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onBookClick}
        className="mt-3 w-full min-h-[40px] lg:min-h-[42px] rounded-full bg-[#148367] hover:bg-[#0F6D55] text-white text-[12px] lg:text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-[0_10px_20px_-8px_rgba(20,131,103,0.45)] transition-colors"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>{isAr ? 'حجز سريع الآن' : 'Quick Book Now'}</span>
      </button>
    </aside>
  );
}
