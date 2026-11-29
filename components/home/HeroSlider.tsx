'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { getStoreSettings, HeroSlide } from '@/lib/settings';

export default function HeroSlider() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [current, setCurrent] = useState(0);

  const loadSlides = () => {
    const s = getStoreSettings();
    if (s.heroSlides && s.heroSlides.length > 0) {
      setSlides(s.heroSlides);
    }
  };

  useEffect(() => {
    loadSlides();

    const handleUpdate = () => loadSlides();
    window.addEventListener('shopworld_settings_updated', handleUpdate);
    return () => window.removeEventListener('shopworld_settings_updated', handleUpdate);
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides]);

  if (slides.length === 0) return null;

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[current] || slides[0];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg bg-gray-900 my-4 sm:my-6">
      <div className={`relative min-h-[300px] sm:min-h-[420px] md:min-h-[460px] bg-gradient-to-r ${slide.bgGradient || 'from-[#02718f] via-[#045065] to-[#081621]'} flex items-center transition-all duration-700`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-12 py-6 sm:py-10 w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          
          {/* Text Content */}
          <div className="space-y-3 sm:space-y-4 text-white z-10 text-center md:text-left">
            {slide.badge && (
              <span className="inline-block bg-[#F26E1D] text-white text-[10px] sm:text-[11px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-xs">
                {slide.badge}
              </span>
            )}
            
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight whitespace-pre-line drop-shadow-xs">
              {slide.title}
            </h1>
            
            {slide.subtitle && (
              <p className="text-xs sm:text-base text-gray-200 max-w-md font-medium leading-relaxed mx-auto md:mx-0">
                {slide.subtitle}
              </p>
            )}

            <div className="pt-1 sm:pt-2">
              <Link
                href={slide.link || '/shop'}
                className="inline-flex items-center gap-2 bg-[#F26E1D] hover:bg-[#d6590f] text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-lg shadow-orange-600/30 transition-all active:scale-95 group"
              >
                CHECK TOP DEALS
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Banner Graphic Image */}
          <div className="relative w-full h-[180px] sm:h-[320px] md:h-[380px] flex items-center justify-center">
            {slide.image && (
              <div className="relative w-full h-full max-w-[420px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
          </div>
        </div>

        {/* Carousel Arrows (Hidden on mobile to keep banner text and button clear) */}
        {slides.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-all z-20 backdrop-blur-xs cursor-pointer border border-white/10 active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-all z-20 backdrop-blur-xs cursor-pointer border border-white/10 active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Pagination Dots */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  current === idx ? 'w-6 bg-[#F26E1D]' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
