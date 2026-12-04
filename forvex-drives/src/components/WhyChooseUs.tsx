"use client";

import {
  Car,
  ShieldCheck,
  LayoutGrid,
  HeadphonesIcon,
  Star,
} from "lucide-react";

const features = [
  {
    icon: LayoutGrid,
    title: "Wide Selection of Cars",
    desc: "From reliable family SUVs to luxury sedans — find the right vehicle for every lifestyle and budget.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Inspection",
    desc: "Every car is thoroughly inspected with verified service history and transparent condition reports.",
  },
  {
    icon: Car,
    title: "Smooth Documentation",
    desc: "Hassle-free RC transfer, NOC assistance and clear paperwork from inquiry to delivery.",
  },
  {
    icon: HeadphonesIcon,
    title: "Customer Support",
    desc: "Our dedicated team is available to assist you before, during and after your car purchase.",
  },
  {
    icon: Star,
    title: "Premium Buying Experience",
    desc: "All vehicles are meticulously detailed and prepared to deliver a first-class ownership experience.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28"
      style={{ backgroundColor: "#0d0d0d" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">OUR ADVANTAGE</p>
          <h2
            className="text-3xl md:text-4xl text-white"
            style={{ fontWeight: 600 }}
          >
            Why Choose{" "}
            <span style={{ color: "#DBAE56" }}>Forvex Drives?</span>
          </h2>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`p-7 border border-white/10 group hover:border-[#DBAE56]/40 transition-all duration-300 ${
                  index === 4 ? "lg:col-start-2" : ""
                }`}
                style={{ borderRadius: "8px" }}
              >
                <div
                  className="w-11 h-11 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#DBAE56]"
                  style={{
                    backgroundColor: "#1a1a1a",
                    borderRadius: "6px",
                  }}
                >
                  <Icon
                    size={20}
                    className="text-[#DBAE56] group-hover:text-black transition-colors duration-300"
                  />
                </div>
                <h3
                  className="text-white text-sm mb-2"
                  style={{ fontWeight: 600 }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
