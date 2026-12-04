import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Photo Gallery & Testimonials – FORVEX DRIVES",
  description:
    "See happy customer deliveries and client testimonials at FORVEX DRIVES.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}

