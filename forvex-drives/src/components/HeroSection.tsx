"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";

const heroStats = [
  { number: "200+", label: "Vehicles in Fleet" },
  { number: "10K+", label: "Happy Customers" },
  { number: "5+", label: "Years Experience" },
  { number: "24/7", label: "Customer Support" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-white md:flex md:items-center md:pt-20"
    >
      {/* ── Desktop ──────────────────────────────────── */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/hero-desktop.jpg"
          alt="FORVEX DRIVES – Premium Pre-Owned Cars"
          fill
          priority
          quality={100}
          unoptimized
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        {/* Left white fade concentrated on the left so car & sunset stay sharp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, rgba(255, 255, 255, 0.96) 25%, rgba(255, 255, 255, 0.65) 40%, rgba(255, 255, 255, 0.08) 60%, transparent 75%)",
          }}
        />
        {/* Subtle diagonal gold accent streak */}
        <div
          className="pointer-events-none absolute -top-12 right-[18%] w-28 h-[55%] rotate-[28deg] opacity-30"
          style={{
            background:
              "linear-gradient(180deg, rgba(219,174,86,0.75) 0%, rgba(219,174,86,0.25) 70%, transparent 100%)",
          }}
        />
      </div>

      {/* Desktop Content */}
      <div className="relative z-10 hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-md lg:max-w-lg">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-800 mb-4">
            PREMIUM PRE-OWNED CARS • FORVEX DRIVES
          </p>

          <h1
            className="text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-[#111111] mb-5"
            style={{ fontWeight: 600 }}
          >
            Your Dream 
            <br />
            Starts <span style={{ color: "#DBAE56" }}>Here..</span>
          </h1>

          <p className="text-gray-600 text-base md:text-[1.05rem] leading-relaxed mb-7 max-w-sm">
            Handpicked pre-owned luxury, SUV and executive cars inspected for
            quality and performance.
          </p>

          <div className="flex flex-row gap-3">
            <Link
              href="/cars"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "#D19E32", borderRadius: "3px" }}
            >
              Explore Cars
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm bg-white/85"
            >
              <MessageSquare size={15} />
              Enquire Now
            </Link>
          </div>

          {/* 4 Stats in one row */}
          <div className="grid grid-cols-4 gap-4 mt-8 pt-5 border-t border-gray-200/80 max-w-md">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-lg font-bold leading-none mb-1"
                  style={{ color: "#DBAE56" }}
                >
                  {stat.number}
                </p>
                <p className="text-[11px] text-gray-600 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile ──────────────────────────────────── */}
      <div className="relative z-10 flex flex-col min-h-screen md:hidden bg-white">
        {/* gold diagonal accent */}
        <div
          className="pointer-events-none absolute top-16 -right-24 w-44 h-[520px] rotate-[28deg] opacity-20 z-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(219,174,86,0.6) 0%, rgba(219,174,86,0.15) 70%, transparent 100%)",
          }}
        />

        {/* Text */}
        <div className="relative z-20 px-5 pt-20 pb-2">
          <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-gray-800 mb-2">
            PREMIUM PRE-OWNED CARS • FORVEX DRIVES
          </p>
          <h1
            className="text-[1.95rem] leading-[1.12] text-[#111111] mb-2.5"
            style={{ fontWeight: 600 }}
          >
            Your Dream
            <br />
            Starts <span style={{ color: "#DBAE56" }}>Here..</span>
          </h1>
          <p className="text-gray-600 text-[13px] leading-relaxed mb-4 max-w-[290px]">
            Handpicked pre-owned luxury, SUV and executive cars inspected for
            quality and performance.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: "#D19E32", borderRadius: "3px" }}
            >
              Explore Cars <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="btn-outline inline-flex items-center gap-2 px-5 py-3 text-sm bg-white"
            >
              <MessageSquare size={14} />
              Enquire Now
            </Link>
          </div>

          {/* 4 Stats in one single compact row on mobile */}
          <div className="grid grid-cols-4 gap-2 mt-5 pt-3.5 border-t border-gray-200/80">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-sm font-bold leading-none mb-1"
                  style={{ color: "#DBAE56" }}
                >
                  {stat.number}
                </p>
                <p className="text-[10px] text-gray-600 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile car image */}
        <div className="relative w-full flex-1 min-h-[46vh] mt-1">
          <Image
            src="/images/hero-mobile.jpg"
            alt="FORVEX DRIVES"
            fill
            priority
            quality={100}
            unoptimized
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center bottom" }}
          />
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white via-white/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white/90 to-transparent" />
        </div>
      </div>
    </section>
  );
}
