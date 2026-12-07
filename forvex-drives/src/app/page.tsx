import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CarsSection from "@/components/CarsSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getCarsWithFolderImages } from "@/lib/getCarImages";

export default function Home() {
  const cars = getCarsWithFolderImages();

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CarsSection cars={cars} previewLimit={6} />
        <GallerySection previewLimit={8} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
