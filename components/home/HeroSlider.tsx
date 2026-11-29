'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/mockData';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[current];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg bg-gray-900 my-4 sm:my-6">
      <div className={`relative min-h-[360px] sm:min-h-[420px] md:min-h-[460px] bg-gradient-to-r ${slide.bgGradient} flex items-center transition-all duration-700`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Text Content */}
          <div className="space-y-4 text-white z-10">
            <span className="inline-block bg-[#F26E1D] text-white text-[11px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-xs">
              {slide.badge}
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight whitespace-pre-line drop-shadow-xs">
              {slide.title}
            </h1>
            
            <p className="text-sm sm:text-base text-gray-200 max-w-md font-medium leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href={slide.link}
                className="inline-flex items-center gap-2 bg-[#F26E1D] hover:bg-[#d6590f] text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-orange-600/30 active:scale-95 transition-all group"
              >
                {slide.ctaText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-4/3 w-full max-w-md mx-auto hidden sm:block">
            <div className="absolute inset-0 bg-white/10 rounded-2xl filter blur-2xl transform -rotate-6" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

        </div>

        {/* Prev / Next Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition-colors z-20"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition-colors z-20"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                current === i ? 'w-6 bg-[#F26E1D]' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
