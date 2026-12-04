"use client";

import { Search, CalendarCheck, KeyRound } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose Your Car",
    description:
      "Browse our collection and find the perfect vehicle for your journey.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book Your Ride",
    description:
      "Choose your rental dates and submit your booking request in minutes.",
  },
  {
    number: "03",
    icon: KeyRound,
    title: "Drive Away",
    description: "Get your car and enjoy your journey. It&apos;s that simple.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">SIMPLE PROCESS</p>
          <h2
            className="text-3xl md:text-4xl text-black"
            style={{ fontWeight: 600 }}
          >
            Rent Your Car in{" "}
            <span style={{ color: "#DBAE56" }}>3 Simple Steps</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-10 left-[calc(16.66%)] right-[calc(16.66%)] h-px"
            style={{ backgroundColor: "#DBAE56", opacity: 0.3 }}
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Number */}
                <div className="relative mb-5">
                  <div
                    className="w-20 h-20 flex items-center justify-center border-2 transition-all duration-300 group-hover:border-[#DBAE56] group-hover:bg-[#DBAE56]/5"
                    style={{
                      borderColor: index === 1 ? "#DBAE56" : "#e5e7eb",
                      backgroundColor: index === 1 ? "#FBF4E3" : "#fafafa",
                      borderRadius: "2px",
                    }}
                  >
                    <Icon
                      size={28}
                      style={{
                        color: index === 1 ? "#DBAE56" : "#9ca3af",
                        transition: "color 0.3s",
                      }}
                      className="group-hover:text-[#DBAE56]"
                    />
                  </div>
                  {/* Step number badge */}
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center text-xs font-700 text-black"
                    style={{
                      backgroundColor: "#DBAE56",
                      fontWeight: 700,
                      borderRadius: "1px",
                    }}
                  >
                    {index + 1}
                  </span>
                </div>

                <h3
                  className="text-base text-black mb-2"
                  style={{ fontWeight: 600 }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 text-sm"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}

