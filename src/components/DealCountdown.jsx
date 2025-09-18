'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function DealCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endDate = new Date();
      endDate.setDate(now.getDate() + 3); 
      
      const difference = endDate - now;
      
      if (difference > 0) {
       const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        
       const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        
       const minutes = Math.floor((difference / 1000 / 60) % 60);
        
       const seconds = Math.floor((difference / 1000) % 60);
        
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };
    
    const timer = setInterval(calculateTimeLeft, 1000);
      calculateTimeLeft();
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gray-50 py-12">
  <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
    <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
            <div className="relative aspect-video">
              <Image src="https://woodmart.xtemos.com/wp-content/uploads/2016/07/blog-1-furnit-1-768x442.jpg"
                alt="Deal of the Day"
                fill
                className="object-cover rounded-lg border-4 border-orange-400 shadow-lg"
              />
            </div>
          </div>
          <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-[#212121] mb-4 underline decoration-orange-500 decoration-4 underline-offset-4">
            Deal of the Day
           </h2>
        <h3 className="text-xl font-semibold text-orange-600 mb-2 underline decoration-orange-400 decoration-2 underline-offset-2">
           Apple Watch Series 8
        </h3>
        <div className="flex items-center mb-4">
        <span className="text-2xl font-bold text-orange-600 mr-3 underline decoration-orange-400 decoration-2 underline-offset-2">
                $399.00
           </span>
            <span className="text-lg text-gray-400 line-through">$499.00</span>
            </div>
          <p className="text-gray-600 mb-6">
             The latest Apple Watch with advanced health features and a sleek design. Limited time offer!
          </p>    
            <div className="mb-8">
              <p className="text-gray-500 mb-2">Hurry up! Offer ends in:</p>
              <div className="flex space-x-2">
                <div className="bg-orange-50 border border-orange-300 p-3 rounded-lg shadow-sm text-center w-16">
       <div className="text-xl font-bold text-orange-600">{timeLeft.days}</div>
    <div className="text-xs text-orange-500 underline underline-offset-2">Days</div>
         </div>
      <div className="bg-orange-50 border border-orange-300 p-3 rounded-lg shadow-sm text-center w-16">
      <div className="text-xl font-bold text-orange-600">{timeLeft.hours}</div>
         <div className="text-xs text-orange-500 underline underline-offset-2">Hours</div>
        </div>
  <div className="bg-orange-50 border border-orange-300 p-3 rounded-lg shadow-sm text-center w-16">
    <div className="text-xl font-bold text-orange-600">{timeLeft.minutes}</div>
                  <div className="text-xs text-orange-500 underline underline-offset-2">Mins</div>
      </div>
                     <div className="text-xl font-bold text-orange-600">{timeLeft.seconds}</div>
                  <div className="text-xs text-orange-500 underline underline-offset-2">Secs</div>
          </div>
          </div>
         
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md transition-colors font-semibold shadow-md underline underline-offset-2 decoration-white">
           Add to Cart
            </button>
      </div>
    </div>
      </div>
    </div>
  );
}