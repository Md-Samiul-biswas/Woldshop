'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ImageGalleryProps {
  images: { id: number; src: string; alt: string }[];
  productName: string;
  discountPercentage?: number;
}

export default function ImageGallery({
  images,
  productName,
  discountPercentage = 0,
}: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = images[selectedIndex] || images[0];

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image Display */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-2xs group">
        {activeImage && (
          <Image
            src={activeImage.src}
            alt={activeImage.alt || productName}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {discountPercentage > 0 && (
          <span className="absolute top-3 left-3 bg-[#F26E1D] text-white text-xs font-black px-2.5 py-1 rounded-full shadow-xs">
            -{discountPercentage}%
          </span>
        )}
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 bg-white shrink-0 transition-all cursor-pointer active:scale-95 ${
                selectedIndex === idx
                  ? 'border-[#02718f] shadow-xs'
                  : 'border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt || `${productName} ${idx + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
