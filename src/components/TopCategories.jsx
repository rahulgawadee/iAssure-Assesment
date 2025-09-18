'use client';

import Image from 'next/image';
import categories from '@/utils/categories.json';

export default function TopCategories() {
  return (
    <section className="w-full bg-white py-8 md:py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 relative inline-block">
          TOP CATEGORIES
            <span className="block h-[2px] w-10 bg-orange-500 mt-2 mx-auto"></span>
          </h2>
     </div>        <div className="flex justify-center">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 sm:gap-8 md:gap-10">
           {categories.topCategories.map((cat) => (
              <div key={cat.name} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 relative mb-3 sm:mb-4">
                  {/* Images are loaded from external URLs as per the guideline, since official images could not be downloaded */}
                  <Image src={cat.image}
                    alt={cat.name}
                 fill
                    className="object-cover rounded-lg"
                  />
             </div>
               <h3 className="text-xs sm:text-sm font-semibold uppercase text-gray-800">{cat.name}</h3>
        <p className="text-[10px] sm:text-xs text-gray-500">{cat.count} products</p>
              </div>
          ))}
          </div>
      </div>
      </div>
    </section>
  );
}