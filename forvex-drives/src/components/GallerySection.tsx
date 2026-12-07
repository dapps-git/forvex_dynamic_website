"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star, X } from "lucide-react";
import DeliveriesStrip from "./DeliveriesStrip";

const defaultDeliveries = [
  {
    src: "/images/deliveries/delivery-1.jpg",
    title: "Mr. Ramesh & Family",
    subtitle: "Valanchery, Malappuram",
  },
  {
    src: "/images/deliveries/delivery-2.jpg",
    title: "Maruti Suzuki Ritz VDI",
    subtitle: "Happy Customer – Valanchery, Malappuram",
  },
  {
    src: "/images/deliveries/delivery-3.jpg",
    title: "Cijo Jose Poolons",
    subtitle: "President, YINTUC Thrissur District",
  },
  {
    src: "/images/deliveries/delivery-4.jpg",
    title: "Toyota Innova Hycross VX Strong Hybrid",
    subtitle: "MH Registered – Delivered by Forvex Drives",
  },
];

const defaultTestimonials = [
  {
    name: "Cijo Jose Poolons",
    location: "President, YINTUC Thrissur District",
    vehicle: "MH Registered Toyota Innova Hycross VX Strong Hybrid",
    rating: 5,
    quote:
      "Purchased an MH Registered Toyota Innova Hycross VX Strong Hybrid from Forvex Drives. Smooth paperwork, transparent dealing and an immaculate vehicle.",
  },
  {
    name: "Mr. Ramesh",
    location: "Valanchery, Malappuram",
    vehicle: "Maruti Suzuki Ritz VDI (2013)",
    rating: 5,
    quote:
      "I have purchased an Original Kerala registered 2013 Model Maruti Suzuki Ritz from Forvex Drives. It was a well maintained and neat vehicle. Very much happy with their service. I suggest Forvex Drives for trusted services and quality maintained vehicle.",
  },
  {
    name: "Arjun Menon",
    location: "Kochi, Kerala",
    vehicle: "Audi Q3 35 TDI",
    rating: 5,
    quote:
      "The entire buying experience with Forvex Drives was transparent and effortless. The Audi Q3 was in immaculate condition with complete service records.",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

function resolveImg(url: string) {
  if (!url) return "";
  if (url.startsWith("http://localhost:5000/uploads/gallery/")) {
    return url.replace(
      "http://localhost:5000/uploads/gallery/",
      "/images/deliveries/"
    );
  }
  if (url.startsWith("http://localhost:5000/uploads/")) {
    return url.replace("http://localhost:5000/uploads/", "/images/");
  }
  return url;
}

interface GallerySectionProps {
  previewLimit?: number;
}

export default function GallerySection({ previewLimit }: GallerySectionProps) {
  const [deliveries, setDeliveries] = useState(defaultDeliveries);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!API_BASE) return;
    fetch(`${API_BASE}/api/gallery`)
      .then((res) => (res.ok ? res.json() : []))
      .then((remote: typeof defaultDeliveries) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setDeliveries(
            remote.map((item) => ({ ...item, src: resolveImg(item.src) }))
          );
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/api/testimonials`)
      .then((res) => (res.ok ? res.json() : []))
      .then((remote: typeof defaultTestimonials) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setTestimonials(remote);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? null : (i + 1) % deliveries.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + deliveries.length) % deliveries.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, deliveries.length]);

  return (
    <>
      {/* ── Happy Deliveries Marquee Strip ── */}
      <DeliveriesStrip />

      {/* ── Happy Deliveries Grid ── */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl text-black"
              style={{ fontWeight: 600 }}
            >
              Moments of <span style={{ color: "#DBAE56" }}>Trust</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(previewLimit
              ? deliveries.slice(0, previewLimit)
              : deliveries
            ).map((item, idx) => (
              <div
                key={item.src}
                onClick={() => setActiveIndex(idx)}
                className="car-card bg-white border border-gray-200 overflow-hidden cursor-pointer group"
                style={{ borderRadius: "4px" }}
              >
                <div className="relative h-64 sm:h-72 bg-gray-100 overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm font-semibold text-black mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {previewLimit && (
            <div className="mt-7 text-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-normal text-black hover:text-[#DBAE56] transition-colors"
              >
                View Full Gallery
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-10 md:py-14 bg-[#0d0d0d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl text-white"
              style={{ fontWeight: 600 }}
            >
              What Our <span style={{ color: "#DBAE56" }}>Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-7 border border-white/10 bg-[#141414] flex flex-col justify-between hover:border-[#DBAE56]/40 transition-colors"
                style={{ borderRadius: "4px" }}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="fill-[#DBAE56] text-[#DBAE56]"
                        />
                      ))}
                    </div>
                    <Quote size={20} className="text-[#DBAE56]/50" />
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-[#DBAE56] mt-0.5">{t.vehicle}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-black overflow-hidden"
            style={{ borderRadius: "8px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveIndex(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-20 w-9 h-9 bg-black/80 text-white flex items-center justify-center hover:bg-black"
              style={{ borderRadius: "6px" }}
            >
              <X size={18} />
            </button>

            <div className="relative h-[65vh] w-full">
              <Image
                src={deliveries[activeIndex].src}
                alt={deliveries[activeIndex].title}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
              <button
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + deliveries.length) % deliveries.length
                  )
                }
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/70 text-white flex items-center justify-center hover:bg-black"
                style={{ borderRadius: "6px" }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % deliveries.length)
                }
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/70 text-white flex items-center justify-center hover:bg-black"
                style={{ borderRadius: "6px" }}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="p-4 bg-[#111111] text-white flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">
                  {deliveries[activeIndex].title}
                </p>
                <p className="text-xs text-gray-400">
                  {deliveries[activeIndex].subtitle}
                </p>
              </div>
              <span className="text-xs text-gray-400">
                {activeIndex + 1} / {deliveries.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

