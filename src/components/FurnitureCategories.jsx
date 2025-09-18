import Image from 'next/image';
import data from '@/utils/data.json';

export default function FurnitureAndBrands() {
  return (
    <section className="bg-white py-16 sm:py-24">
    <div className="container mx-auto px-4">
    <div className="text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-[#222]">
           FURNITURE CATEGORIES
         </h2>
         <div className="w-16 h-[3px] bg-orange-500 mx-auto mt-3 mb-12" />
        </div>
       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 text-center">
          {data.furnitureCategories.map((cat) => (
         <div key={cat.name} className="flex flex-col items-center">
            <div className="relative w-full h-[120px] mb-5">
               {/* Images are loaded from external URLs as per the guideline, since official images could not be downloaded */}
               <Image src={cat.image || '/images/placeholder-category.png'}
                alt={cat.name}
                  fill
                className="object-contain"
                />
            </div>
            <h3 className="text-sm font-bold tracking-wider text-[#222] uppercase">
             {cat.name}
            </h3>
              <p className="text-sm text-[#888] mt-1">{cat.count} products</p>
            </div>
          ))}      </div>
        <div className="mt-24">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">          {data.brands.map((brand) => (
            <div key={brand.name} className="relative h-10 w-28">
               <Image src={brand.logo}
                  alt={brand.name}
                 fill
                  className="object-contain filter grayscale transition duration-300 hover:grayscale-0"
                />
              </div>
        ))}
         </div>
     </div>
      </div>
    </section>
  );
}