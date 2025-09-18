import Header from '@/components/Header';
import HeroSlider from '@/components/HeroSlider';
import TopCategories from '@/components/TopCategories';
import InfoBar from '@/components/InfoBar';
import ProductGrid from '@/components/ProductGrid';
import PromotionalBanners from '@/components/PromotionalBanners';
import DealCountdown from '@/components/DealCountdown';
import FurnitureCategories from '@/components/FurnitureCategories';
import BlogSection from '@/components/BlogSection';
import HomeFeatures from '@/components/HomeFeatures';
import Footer from '@/components/Footer';
import products from '@/utils/products.json';
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/rahul-gawade');
  return null;
}