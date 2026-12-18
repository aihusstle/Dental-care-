'use client';

import React, {useEffect, useRef, useState} from 'react';
import 'leaflet/dist/leaflet.css';
import {Plus, Minus, LocateFixed, Maximize2} from 'lucide-react';
import type {Map as LeafletMap} from 'leaflet';

export type ClinicLocale = 'en' | 'ar';

const CLINIC_COORDS: [number, number] = [25.2195, 55.2562];

export default function InteractiveClinicMap({
  lang = 'en',
  mode = 'compact',
  onExpand,
}: {
  lang?: ClinicLocale;
  mode?: 'compact' | 'full';
  onExpand?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const onExpandRef = useRef(onExpand);
  const [zoomLevel, setZoomLevel] = useState(15);

  useEffect(() => {
    onExpandRef.current = onExpand;
  }, [onExpand]);

  const clinicTitle =
    lang === 'ar' ? 'عيادة سمايل أورا للأسنان' : 'SmileAura Dental Clinic';
  const clinicSub =
    lang === 'ar' ? '123 شارع العافية · مواقف خاصة' : '123 Wellness Ave · Valet Parking';

  useEffect(() => {
    let cancelled = false;
    let instance: LeafletMap | null = null;

    async function initMap() {
      const container = containerRef.current;
      if (!container) return;

      const L = (await import('leaflet')).default;
      if (cancelled || !containerRef.current) return;

      instance = L.map(containerRef.current, {
        center: CLINIC_COORDS,
        zoom: 15,
        minZoom: 12,
        maxZoom: 18,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: true,
        tapHold: false,
      });

      const tileUrl =
        mode === 'compact'
          ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png'
          : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(instance);

      const teardropPinHtml = `
        <div style="position:relative;width:36px;height:44px;display:flex;align-items:flex-start;justify-content:center;filter:drop-shadow(0 5px 8px rgba(15,44,35,0.28));">
          <div style="width:30px;height:30px;border-radius:50% 50% 50% 0;background:#148367;border:2px solid #ffffff;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;">
            <span style="width:10px;height:10px;border-radius:9999px;background:#ffffff;transform:rotate(45deg);display:block;"></span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: teardropPinHtml,
        className: '',
        iconSize: [36, 44],
        iconAnchor: [18, 38],
        popupAnchor: [0, -34],
      });

      const marker = L.marker(CLINIC_COORDS, {icon: customIcon}).addTo(
        instance,
      );

      if (mode === 'full') {
        marker.bindPopup(
          `<div style="font-family:sans-serif;text-align:center;min-width:140px;padding:2px 0;">
            <strong style="color:#142621;font-size:12px;display:block;">${clinicTitle}</strong>
            <span style="color:#148367;font-size:11px;font-weight:600;">${clinicSub}</span>
          </div>`,
        );
        marker.openPopup();
      } else {
        marker.on('click', () => {
          onExpandRef.current?.();
        });
      }

      instance.on('zoomend', () => {
        if (instance) {
          setZoomLevel(instance.getZoom());
        }
      });

      mapRef.current = instance;
      window.setTimeout(() => {
        instance?.invalidateSize();
      }, 150);
    }

    initMap();

    return () => {
      cancelled = true;
      mapRef.current = null;
      if (instance) {
        instance.remove();
      }
    };
  }, [clinicSub, clinicTitle, mode]);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    mapRef.current?.zoomOut();
  };

  const handleRecenter = (e: React.MouseEvent) => {
    e.stopPropagation();
    mapRef.current?.setView(CLINIC_COORDS, 15, {animate: true});
  };

  const isCompact = mode === 'compact';

  return (
    <div
      dir="ltr"
      className={`relative w-full overflow-hidden rounded-xl border border-[#DCECE6] bg-[#F4F5EF] ${
        isCompact
          ? 'clinic-map-compact h-full min-h-[164px]'
          : 'clinic-map-full h-[240px]'
      }`}
    >
      <div
        ref={containerRef}
        aria-label={clinicTitle}
        className="w-full h-full z-0"
      />

      {isCompact ? (
        /* Ultra-minimal corner toolbar so 94% of map artwork matches the clean template preview */
        <div className="absolute bottom-1.5 right-1.5 z-[400] flex items-center gap-0.5 rounded-lg bg-white/88 backdrop-blur-xs border border-[#DCECE6] p-0.5 shadow-xs">
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomLevel >= 18}
            aria-label={lang === 'ar' ? 'تكبير الخريطة' : 'Zoom in'}
            className="w-5 h-5 rounded flex items-center justify-center text-[#142621] hover:bg-[#EAF6F1] disabled:opacity-40 transition-colors"
          >
            <Plus className="w-3 h-3" strokeWidth={2.4} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoomLevel <= 12}
            aria-label={lang === 'ar' ? 'تصغير الخريطة' : 'Zoom out'}
            className="w-5 h-5 rounded flex items-center justify-center text-[#142621] hover:bg-[#EAF6F1] disabled:opacity-40 transition-colors"
          >
            <Minus className="w-3 h-3" strokeWidth={2.4} />
          </button>
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={lang === 'ar' ? 'تكبير الخريطة' : 'Expand map'}
              className="w-5 h-5 rounded flex items-center justify-center text-[#148367] hover:bg-[#EAF6F1] transition-colors"
            >
              <Maximize2 className="w-2.5 h-2.5" strokeWidth={2.4} />
            </button>
          )}
        </div>
      ) : (
        <div className="absolute top-2 right-2 z-[400] flex flex-col gap-1">
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomLevel >= 18}
            aria-label={lang === 'ar' ? 'تكبير الخريطة' : 'Zoom in'}
            className="w-7 h-7 rounded-lg bg-white/95 hover:bg-white border border-[#DCECE6] text-[#142621] shadow-xs flex items-center justify-center disabled:opacity-45 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.3} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoomLevel <= 12}
            aria-label={lang === 'ar' ? 'تصغير الخريطة' : 'Zoom out'}
            className="w-7 h-7 rounded-lg bg-white/95 hover:bg-white border border-[#DCECE6] text-[#142621] shadow-xs flex items-center justify-center disabled:opacity-45 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={2.3} />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label={
              lang === 'ar' ? 'إعادة التمركز على العيادة' : 'Center on clinic'
            }
            className="w-7 h-7 rounded-lg bg-white/95 hover:bg-white border border-[#DCECE6] text-[#148367] shadow-xs flex items-center justify-center transition-colors"
          >
            <LocateFixed className="w-3.5 h-3.5" strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>
  );
}
