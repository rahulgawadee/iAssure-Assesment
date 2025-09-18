'use client';

import {
  ChevronDown,
  Facebook,
  Twitter,
  Instagram,
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Mail
} from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full text-sm font-medium">
     <div className="bg-[#0f2c53] text-white">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center h-9 px-4 text-xs">
        <div className="flex items-center gap-3 whitespace-nowrap">
         <div className="flex items-center gap-1 cursor-pointer">
            <span>ENGLISH</span>
<ChevronDown className="w-3 h-3" />
       </div>
        <div className="flex items-center gap-1 cursor-pointer">
         <span>COUNTRY</span>
          <ChevronDown className="w-3 h-3" />
            </div>
           <span className="hidden sm:inline ml-4">FREE SHIPPING FOR ALL ORDERS OF $150</span>
          </div>
          <div className="flex items-center gap-4">
        <a href="#"><Facebook className="w-4 h-4" /></a>
          <a href="#"><Twitter className="w-4 h-4" /></a>
          <a href="#"><Instagram className="w-4 h-4" /></a>
           <a href="#" className="hidden md:flex items-center gap-1">
             <Mail className="w-4 h-4" />
              NEWSLETTER
            </a>
            <a href="#" className="hidden md:inline">CONTACT US</a>
            <a href="#" className="hidden md:inline">FAQS</a>
          </div>
        </div>
      </div>
      <div className="bg-[#0f2c53] py-4">
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between flex-wrap gap-4">
         <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="text-white text-xl font-bold flex items-center gap-2 whitespace-nowrap">
            <div className="w-7 h-7 border-2 border-white rounded-full flex items-center justify-center text-xs">▲</div>
            woodmart.
          </div>
          <div className="flex-1 w-full md:max-w-3xl md:flex hidden">
            <div className="flex w-full rounded-full overflow-hidden border border-gray-300 bg-white">
              <input
                type="text"
                placeholder="Search for products"
                className="w-full px-4 py-2 text-gray-700 focus:outline-none"
              />
              <div className="flex items-center border-l border-gray-300 px-4 cursor-pointer text-gray-600">
                SELECT CATEGORY <ChevronDown className="w-4 h-4 ml-1" />
              </div>
              <button className="bg-[#fcb900] text-white px-4 flex items-center justify-center">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-white text-xs">
            <a href="#" className="hidden sm:block hover:underline">LOGIN / REGISTER</a>
            <Heart className="w-5 h-5" />
            <div className="relative">
              <span role="img" aria-label="Compare" className="w-5 h-5 text-lg">🔄</span>
              <span className="absolute -top-2 -right-2 bg-[#fcb900] text-black text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </div>
            <div className="relative flex items-center gap-1">
              <span role="img" aria-label="Cart" className="w-5 h-5 text-lg">🛒</span>
              <span className="hidden sm:inline">$0.00</span>
              <span className="absolute -top-2 -right-3 bg-[#fcb900] text-black text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white shadow-sm border-t border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between text-xs text-[#212121]">
        <button className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-lg">☰</span> BROWSE CATEGORIES
         </button>
        <nav className="hidden md:flex items-center gap-6">           <a href="#" className="hover:text-[#fcb900]">HOME</a>         <a href="#" className="flex items-center hover:text-[#fcb900]">
              SHOP <ChevronDown className="w-4 h-4 ml-1" />
        </a>
            <a href="#" className="hover:text-[#fcb900]">BLOG</a>
          <a href="#" className="flex items-center hover:text-[#fcb900]">
            PAGES <ChevronDown className="w-4 h-4 ml-1" />
            </a>
            <a href="#" className="hover:text-[#fcb900]">ELEMENTS</a>
            <a href="#" className="hover:text-[#fcb900]">BUY</a>
          </nav>
          <div className="hidden md:flex items-center gap-4 text-[#fcb900] font-semibold">
            <a href="#" className="hover:underline">SPECIAL OFFER</a>
            <a href="#" className="text-gray-800 font-normal">PURCHASE THEME</a>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden px-4 py-3 space-y-3 text-sm">
          <a href="#" className="block">HOME</a>
            <a href="#" className="block">SHOP</a>
        <a href="#" className="block">BLOG</a>

         <a href="#" className="block">ELEMENTS</a>
            <hr />
            <a href="#" className="block text-[#fcb900] font-semibold">SPECIAL OFFER</a>
            <a href="#" className="block">PURCHASE THEME</a>
          </div>      )}
      </div>
    </header>
  );
}
