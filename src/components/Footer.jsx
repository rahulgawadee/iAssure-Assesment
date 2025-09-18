'use client';

import {
  Truck,
  Headphones,
  CreditCard,
  MoveRight,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  X,
  Printer,
  Send
} from 'lucide-react';

export default function Footer() {
  
  return (
    <footer className="bg-[#0c2340] text-white text-sm">
      <div className="border-b border-[#1c3558] py-6 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 container mx-auto">
        <div className="flex items-start gap-3">
          <Truck className="text-yellow-400 w-6 h-6 mt-1" />
       <div>
         <h4 className="font-semibold">Free Shipping.</h4>
        <p className="text-gray-400">No one rejects, dislikes.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Headphones className="text-yellow-400 w-6 h-6 mt-1" />
          <div>
            <h4 className="font-semibold">24/7 Support.</h4>
            <p className="text-gray-400">It has survived not only.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CreditCard className="text-yellow-400 w-6 h-6 mt-1" />
          <div>
            <h4 className="font-semibold">Online Payment.</h4>
            <p className="text-gray-400">All the Lorem Ipsum on.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MoveRight className="text-yellow-400 w-6 h-6 mt-1" />
          <div>
            <h4 className="font-semibold">Fast Delivery.</h4>
          <p className="text-gray-400">Many desktop page now.</p>
          </div>
        </div>
  </div>

    <div className="py-12 px-4 container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 border-b border-[#1c3558]">
              <div>
        <h5 className="font-semibold mb-4">OUR STORES</h5>
          <ul className="space-y-2 text-gray-300">
            <li>New York</li>
          <li>London SF</li>
            <li>Cockfosters BP</li>
            <li>Los Angeles</li>
          <li>Chicago</li>
            <li>Las Vegas</li>
          </ul>
      </div>
        <div>
          <h5 className="font-semibold mb-4">USEFUL LINKS</h5>
        <ul className="space-y-2 text-gray-300">
            <li>Privacy Policy</li>
            <li>Returns</li>
          <li>Terms & Conditions</li>
            <li>Contact Us</li>
            <li>Latest News</li>
          <li>Our Sitemap</li>
          </ul>
        </div>
      <div>
          <h5 className="font-semibold mb-4">OUR STORES</h5>
          <ul className="space-y-2 text-gray-300">
          <li>New York</li>
            <li>London SF</li>
            <li>Cockfosters BP</li>
          <li>Los Angeles</li>
            <li>Chicago</li>
            <li>Las Vegas</li>
        </ul>
        </div>
        <div>
        <h5 className="font-semibold mb-4">USEFUL LINKS</h5>
          <ul className="space-y-2 text-gray-300">
<li>Privacy Policy</li>
            <li>Returns</li>
          <li>Terms & Conditions</li>
            <li>Contact Us</li>
           <li>Latest News</li>
            <li>Our Sitemap</li>
         </ul>
       </div>        <div className="lg:col-span-2">
        <h5 className="font-semibold mb-4">Join our newsletter!</h5>
        <p className="text-gray-300 mb-2">
          Will be used in accordance with our{' '}
            <span className="text-yellow-400 underline">Privacy Policy</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <input
              type="email"
            placeholder="Your email address"
             className="bg-transparent border border-gray-500 text-white px-4 py-2 rounded-full w-full text-sm focus:outline-none"
            />
           <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2 text-sm rounded-full">
             SIGN UP
          </button>
         </div>
       </div>
      </div>
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 text-gray-300 text-sm">
        <div>
          <p className="font-medium mb-2">Payment System:</p>
          <div className="flex flex-wrap gap-3">
           <div className="bg-white text-black rounded px-2 py-1 text-xs">Visa</div>
          <div className="bg-white text-black rounded px-2 py-1 text-xs">PayPal</div>
            <div className="bg-white text-black rounded px-2 py-1 text-xs">Mastercard</div>
          <div className="bg-white text-black rounded px-2 py-1 text-xs">Amex</div>
          </div>
        </div>
        <div>
          <p className="font-medium mb-2">Shipping System:</p>
        <div className="flex flex-wrap gap-3">
         <div className="bg-yellow-500 text-black rounded px-2 py-1 text-xs">DHL</div>
    <div className="bg-yellow-600 text-black rounded px-2 py-1 text-xs">UPS</div>
      <div className="bg-purple-600 text-white rounded px-2 py-1 text-xs">FedEx</div>
     <div className="bg-orange-600 text-white rounded px-2 py-1 text-xs">TNT</div>
         <div className="bg-red-600 text-white rounded px-2 py-1 text-xs">DPD</div>
       <div className="bg-blue-500 text-white rounded px-2 py-1 text-xs">GLS</div>
        </div>
        </div>
       <div>
 <p className="font-medium mb-2">Our Social Links:</p>
<div className="flex gap-4">
        <Facebook className="hover:text-yellow-400 w-5 h-5" />
      <X className="hover:text-yellow-400 w-5 h-5" />
        <Printer className="hover:text-yellow-400 w-5 h-5" />
       <Linkedin className="hover:text-yellow-400 w-5 h-5" />
             </div>
        </div>
      </div>
    </footer>
  );
}
