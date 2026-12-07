"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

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

const defaultDeliveryImages = [
  {
    src: "/images/deliveries/delivery-1.jpg",
    alt: "Happy customer – Mr. Ramesh & Family",
  },
  {
    src: "/images/deliveries/delivery-2.jpg",
    alt: "Mr. Ramesh – Maruti Suzuki Ritz VDI",
  },
  {
    src: "/images/deliveries/delivery-3.jpg",
    alt: "Cijo Jose Poolons – President, YINTUC Thrissur District",
  },
  {
    src: "/images/deliveries/delivery-4.jpg",
    alt: "MH Registered Toyota Innova Hycross VX Strong Hybrid",
  },
];

export default function DeliveriesStrip() {
  const [deliveryImages, setDeliveryImages] = useState(defaultDeliveryImages);

  useEffect(() => {
    if (!API_BASE) return;
    fetch(`${API_BASE}/api/gallery`)
      .then((res) => (res.ok ? res.json() : []))
      .then((remote: { src: string; title?: string }[]) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setDeliveryImages(
            remote.map((item) => ({
              src: resolveImg(item.src),
              alt: item.title || "Happy Delivery",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  // Repeat so the horizontal train is wider than any viewport and loops seamlessly at -50%
  const items = [
    ...deliveryImages,
    ...deliveryImages,
    ...deliveryImages,
    ...deliveryImages,
  ];

  return (
    <section className="py-5 md:py-6 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 flex items-center justify-center">
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DBAE56]">
          Happy Deliveries
        </span>
      </div>

      <div className="relative marquee-wrapper w-full overflow-hidden">
        {/* Subtle left/right fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-white to-transparent" />

        <div className="marquee-track flex flex-row flex-nowrap items-center gap-4 sm:gap-5 px-2">
          {items.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="relative flex-shrink-0 w-36 h-36 sm:w-44 sm:h-44 overflow-hidden border border-gray-200 shadow-sm group"
              style={{ borderRadius: "4px" }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                sizes="(max-width: 640px) 144px, 176px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
