'use client';

import Carousel from "./components/ui/Carousel";
import SectionProducts from "./components/ui/SectionProducts";
import SectionQuality from "./components/ui/SectionQuality";
import Footer from "./components/ui/Footer";
import DropdownMenu from "./components/ui/MobileMenuDrawer";

export default function MafriccionHome() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Carousel />
      <SectionProducts />
      <SectionQuality />
      <Footer />
    </div>
  );
}
