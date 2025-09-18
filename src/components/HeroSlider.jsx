'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import heroSlides from '../utils/heroSlides.json';

export default function HeroSlider() {
  
  const slides = heroSlides;

  return (
   <div className="relative w-full">
      <Swiper modules={[Autoplay, Pagination, Navigation]}
       loop
        autoplay={{ delay: 6000 }}
       pagination={{ clickable: true }}
        navigation
       slidesPerView={1}
        className="h-[100vh] sm:h-[90vh]"
>
        {slides.map((slide) => (
         <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[100vh] sm:h-[90vh]">
             <Image
                src={slide.imageUrl}
               alt={slide.title}
                fill
              priority
                className="object-cover object-center"
            />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
             <div className="text-center max-w-4xl mx-auto px-4 text-white">
                <p className="text-sm md:text-base text-[#fcb900] font-semibold mb-3 uppercase tracking-wider">
                  {slide.tagline}
               </p>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                    {slide.title}
             </h1>
                <div className="flex flex-wrap justify-center gap-4">
                   <button className="bg-[#fcb900] hover:bg-[#e0a700] px-6 py-3 rounded-full text-sm font-bold uppercase text-white transition">
                   {slide.ctaPrimary}
             </button>
                  <button className="border border-white px-6 py-3 rounded-full text-sm font-bold uppercase hover:bg-white hover:text-black transition">
                  {slide.ctaSecondary}
                   </button>
                  </div>
           </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10 pointer-events-none">
     </div>    
     <div className="absolute top-1/2 left-4 -translate-y-1/2 z-10">
      </div>
      <div className="absolute top-1/2 right-4 -translate-y-1/2 z-10">      </div>
    </div>
  );
}
        