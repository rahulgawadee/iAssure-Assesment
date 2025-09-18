'use client';

import Image from 'next/image';

const products = [
  {
    img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
    name: 'Gray Shorts',
    price: '$169.00',
  },
  {
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    name: 'Gold Laptop',
    price: '$273.00',
  },
  {
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80',
    name: 'Kitchen Chair',
    oldPrice: '$199.00',
    price: '$149.00',
    badge: '-25%',
  },
  {
    img: 'https://images.unsplash.com/photo-1512499617640-c2f999098c67?auto=format&fit=crop&w=600&q=80',
    name: 'Smartphone Case',
    price: '$49.00',
    newTag: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=80',
    name: 'Dark Mice',
    price: '$59.00',
  },
  {
    img: 'https://images.unsplash.com/photo-1526178613658-3f1622045544?auto=format&fit=crop&w=600&q=80',
    name: 'Red Sneakers',
    price: '$129.00',
  },
];

export default function PromotionalBanners() {
  return (
    <section className="container mx-auto px-4 py-10 bg-white text-black">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="border border-orange-500 rounded-lg p-8 flex flex-col items-center justify-center text-center bg-white min-h-[600px]">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
              alt="Dark Headphones"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <h3 className="mt-8 text-2xl font-semibold">Dark Headphones</h3>
          <p className="text-base text-gray-500 mt-2">Best sellers</p>
          <p className="text-3xl font-bold text-orange-500 mt-3">$154.00</p>
          <div className="flex justify-center gap-6 mt-6 text-base sm:text-lg">
            {[
              { label: 'Days', value: '160' },
              { label: 'Hr', value: '09' },
              { label: 'Min', value: '49' },
              { label: 'Sec', value: '03' },
            ].map((time, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl font-bold">{time.value}</div>
                <div className="text-gray-500">{time.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-center border-b border-[#212121] pb-3 mb-5 gap-3">
            <h3 className="text-xl font-semibold">SPECIAL OFFER</h3>
            <div className="flex gap-4 text-sm">
              <button className="text-yellow-500 font-medium">NEW</button>
              <button className="text-gray-600 hover:text-black">FEATURED</button>
              <button className="text-gray-600 hover:text-black">TOP SELLERS</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="relative group text-center rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-between min-h-[320px]"
              >
                {product.badge && (
                  <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                    {product.badge}
                  </span>
                )}
                {product.newTag && (
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    NEW
                  </span>
                )}
                <div className="relative w-40 h-40 mb-4">
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <h4 className="text-lg font-semibold">{product.name}</h4>
                <p className="text-sm text-gray-500 mt-1">Retail</p>
                <p className="text-lg font-bold text-orange-500 mt-2">
                  {product.oldPrice && (
                    <span className="line-through text-gray-400 mr-2">
                      {product.oldPrice}
                    </span>
                  )}
                  {product.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
