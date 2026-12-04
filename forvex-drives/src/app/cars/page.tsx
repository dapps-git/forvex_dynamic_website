import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CarsSection from "@/components/CarsSection";
import Footer from "@/components/Footer";
import { getCarsWithFolderImages } from "@/lib/getCarImages";

export const metadata: Metadata = {
  title: "Car Collection – FORVEX DRIVES",
  description:
    "Explore our handpicked collection of inspected pre-owned luxury, SUV and executive cars at FORVEX DRIVES.",
};

export default function CarsPage() {
  const cars = getCarsWithFolderImages();

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <CarsSection cars={cars} />
      </main>
      <Footer />
    </div>
  );
}

