import Image from 'next/image';
import { ShoppingCart, Search, Heart } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <article className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">  
      <div className="relative overflow-hidden aspect-square">
        <Image src={product.imageUrl}
          alt={product.name}
        fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
       />
        <div className="absolute top-3 left-3 flex flex-col space-y-2 z-10">
      {product.onSale && (
          <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
           SALE
           </span>          )}
          {product.isNew && (
            <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
        </div>
      </div>
      <header className="p-4 flex-1 flex flex-col">
        <p className="text-gray-500 text-sm mb-1">{product.category}</p>
        <h3 className="font-semibold text-[#212121] mb-2">{product.name}</h3>
      </header>
      {/* Price & Actions */}
      <footer className="px-4 pb-4 flex items-center justify-between">
        <div className="flex items-center">
          {product.onSale ? (
            <>
              <span className="text-[#212121] font-bold">${product.price.toFixed(2)}</span>
              <span className="text-gray-400 line-through ml-2">${product.originalPrice.toFixed(2)}</span>
            </>
         ) : (
           <span className="text-[#212121] font-bold">${product.price.toFixed(2)}</span>
         )}
      </div>
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
       <button className="bg-white p-2 rounded-full hover:bg-[#79a206] hover:text-white transition-colors" aria-label="Add to cart">
            <ShoppingCart className="w-4 h-4" />
       </button>
        <button className="bg-white p-2 rounded-full hover:bg-[#79a206] hover:text-white transition-colors" aria-label="View details">
          <Search className="w-4 h-4" />
       </button>
        <button className="bg-white p-2 rounded-full hover:bg-[#79a206] hover:text-white transition-colors" aria-label="Add to wishlist">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      </footer>
    </article>
  );
}