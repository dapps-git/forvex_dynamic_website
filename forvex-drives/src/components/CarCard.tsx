"use client";

import Image from "next/image";
import { ArrowRight, Calendar, Fuel, Gauge, Images, Zap } from "lucide-react";
import { Car } from "@/types";

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
  onBook: (car: Car) => void;
}

export default function CarCard({ car, onSelect, onBook }: CarCardProps) {
  const coverImage = car.images[0];

  return (
    <div
      onClick={() => onSelect(car)}
      className="car-card bg-white border border-gray-200 overflow-hidden group cursor-pointer flex flex-col shadow-sm"
      style={{ borderRadius: "4px" }}
    >
      {/* Outer Cover Image */}
      <div className="relative overflow-hidden h-56 bg-gray-100">
        <Image
          src={coverImage}
          alt={car.name}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Category chip */}
        <span
          className="absolute top-3 left-3 text-xs px-3 py-1 bg-black/80 text-white backdrop-blur-sm"
          style={{ fontWeight: 600, borderRadius: "3px" }}
        >
          {car.category}
        </span>

        {/* Badge */}
        {car.badge && (
          <span
            className="absolute top-3 right-3 text-xs px-3 py-1"
            style={{
              fontWeight: 600,
              backgroundColor: "#DBAE56",
              color: "#000",
              borderRadius: "3px",
            }}
          >
            {car.badge}
          </span>
        )}

        {/* Photo count pill */}
        {car.images.length > 1 && (
          <span
            className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[11px] px-2.5 py-1 bg-black/75 text-white backdrop-blur-sm"
            style={{ fontWeight: 500, borderRadius: "3px" }}
          >
            <Images size={12} style={{ color: "#DBAE56" }} />
            {car.images.length} Photos
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-1">
            {car.brand}
          </p>
          <h3
            className="text-base text-black mb-3.5"
            style={{ fontWeight: 600, letterSpacing: "-0.01em" }}
          >
            {car.model} {car.variant}
          </h3>

          {/* Specs grid */}
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 mb-5 text-xs text-gray-600">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} style={{ color: "#DBAE56" }} />
              {car.year}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap size={13} style={{ color: "#DBAE56" }} />
              {car.transmission}
            </span>
            <span className="flex items-center gap-1.5">
              <Fuel size={13} style={{ color: "#DBAE56" }} />
              {car.fuel}
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge size={13} style={{ color: "#DBAE56" }} />
              {car.kmsDriven}
            </span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] text-gray-400">Expected Price</p>
            <span className="text-sm sm:text-base text-black" style={{ fontWeight: 600 }}>
              {car.expectedPrice}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBook(car);
            }}
            className="btn-gold inline-flex items-center gap-1.5 text-xs px-3.5 py-2.5 flex-shrink-0"
            style={{ borderRadius: "3px" }}
          >
            Enquire Now
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
