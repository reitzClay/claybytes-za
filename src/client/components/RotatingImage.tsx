import React, { useState, useEffect } from 'react';

interface RotatingImageProps {
  images?: string[];
  fallbackImage: string;
  alt: string;
  interval?: number;
}

export const RotatingImage: React.FC<RotatingImageProps> = ({
  images,
  fallbackImage,
  alt,
  interval = 3500,
}) => {
  const imageList = images && images.length > 0 ? images : [fallbackImage];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (imageList.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % imageList.length);
    }, interval);

    return () => clearInterval(timer);
  }, [imageList.length, interval]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {imageList.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`${alt} ${index + 1}`}
          className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-in-out absolute inset-0 ${
            index === currentIndex ? 'opacity-85 group-hover:opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          loading="lazy"
        />
      ))}
      {imageList.length > 1 && (
        <div className="absolute bottom-2.5 right-2.5 z-20 flex gap-1 pointer-events-none">
          {imageList.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex ? 'bg-emerald-400 w-3.5' : 'bg-white/40 w-1.5'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
