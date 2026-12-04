"use client";

import Image from "next/image";
import { Car, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: Car,
    label: "Quality Certified Fleet",
    desc: "Thoroughly inspected, well-maintained vehicles.",
  },
  {
    icon: Clock,
    label: "Transparent Pricing",
    desc: "Clear documentation, service history & fair deals.",
  },
  {
    icon: Shield,
    label: "Hassle-Free Ownership",
    desc: "Smooth paperwork, RC transfer & dedicated support.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Title (above image) */}
        <div className="md:hidden mb-8">
          <p className="section-label mb-3 flex items-center gap-2">
            ABOUT FORVEX DRIVES
            <span className="gold-line" />
          </p>

          <h2
            className="text-3xl text-black leading-tight"
            style={{ fontWeight: 600 }}
          >
            Your Journey.{" "}
            <span style={{ color: "#DBAE56" }}>Your Freedom.</span> Our Drive.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left – image */}
          <div className="relative">
            <div className="relative overflow-hidden" style={{ borderRadius: "8px" }}>
              <Image
                src="/images/about-car.jpg"
                alt="Toyota Innova Crysta – FORVEX DRIVES"
                width={640}
                height={480}
                className="w-full h-72 md:h-96 object-cover"
                quality={90}
                unoptimized
              />
              {/* Gold accent bar */}
              <div
                className="absolute left-0 top-0 w-1 h-full"
                style={{ backgroundColor: "#DBAE56" }}
              />
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-5 right-6 bg-white shadow-lg px-5 py-4"
              style={{ border: "1px solid #f0f0f0", borderRadius: "8px" }}
            >
              <p className="text-2xl font-bold text-black">5+</p>
              <p className="text-xs text-gray-500 mt-0.5">Years of Excellence</p>
            </div>
          </div>

          {/* Right – content */}
          <div className="pt-6 md:pt-0">
            <div className="hidden md:block">
              <p className="section-label mb-3 flex items-center gap-2">
                ABOUT FORVEX DRIVES
                <span className="gold-line" />
              </p>

              <h2
                className="text-3xl md:text-4xl text-black mb-5 leading-tight"
                style={{ fontWeight: 600 }}
              >
                Your Journey.{" "}
                <span style={{ color: "#DBAE56" }}>Your Freedom.</span> Our Drive.
              </h2>
            </div>

            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
              At Forvex Drives, we make every car buying experience transparent,
              comfortable and memorable. Whether you&apos;re upgrading to a
              luxury sedan, choosing a family SUV or finding your daily drive,
              we offer thoroughly inspected vehicles you can trust.
            </p>

            {/* Feature list */}
            <div className="space-y-5">
              {features.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
                    style={{ backgroundColor: "#FBF4E3", borderRadius: "6px" }}
                  >
                    <Icon size={18} style={{ color: "#DBAE56" }} />
                  </div>
                  <div>
                    <p className="font-600 text-black text-sm" style={{ fontWeight: 600 }}>
                      {label}
                    </p>
                    <p className="text-gray-500 text-sm mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

