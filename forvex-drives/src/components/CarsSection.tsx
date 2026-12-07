"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Car as CarIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Search,
  Settings2,
  X,
} from "lucide-react";
import { Car } from "@/types";
import CarCard from "./CarCard";

interface FilterDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  icon: React.ReactNode;
  ariaLabel: string;
}

function FilterDropdown({
  value,
  onChange,
  options,
  icon,
  ariaLabel,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLabel =
    options.find((o) => o.value === value)?.label ?? options[0]?.label;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 bg-white text-xs text-gray-700 font-medium pl-3 pr-3 py-2.5 border border-gray-200 rounded hover:border-[#DBAE56] focus:border-[#DBAE56] transition-colors"
      >
        <span className="flex items-center gap-2 truncate">
          <span className="text-gray-400 flex-shrink-0">{icon}</span>
          <span className="truncate">{currentLabel}</span>
        </span>
        <ChevronDown
          size={14}
          className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-100 shadow-lg z-40 py-1 max-h-56 overflow-y-auto"
          style={{ borderRadius: "4px" }}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2 text-xs transition-colors ${
                opt.value === value
                  ? "bg-[#DBAE56]/15 text-black font-semibold"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface CarsSectionProps {
  cars: Car[];
  previewLimit?: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

function resolveImg(url: string) {
  if (!url) return "";
  if (url.startsWith("http://localhost:5000/uploads/cars/")) {
    return url.replace("http://localhost:5000/uploads/cars/", "/images/");
  }
  if (url.startsWith("http://localhost:5000/uploads/")) {
    return url.replace("http://localhost:5000/uploads/", "/images/");
  }
  return url;
}

export default function CarsSection({
  cars: initialCars,
  previewLimit,
}: CarsSectionProps) {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Filter controls
  const [brandFilter, setBrandFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [fuelFilter, setFuelFilter] = useState("All");
  const [transmissionFilter, setTransmissionFilter] = useState("All");

  useEffect(() => {
    if (!API_BASE) return;
    fetch(`${API_BASE}/api/cars`)
      .then((res) => (res.ok ? res.json() : []))
      .then((remoteCars: Car[]) => {
        if (Array.isArray(remoteCars) && remoteCars.length > 0) {
          setCars(
            remoteCars.map((c) => ({
              ...c,
              images: (c.images || []).map(resolveImg),
            }))
          );
        }
      })
      .catch(() => {
        // Backend offline; keep static cars
      });
  }, [initialCars]);

  useEffect(() => {
    if (selectedCar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCar]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCar) return;
      if (e.key === "Escape") setSelectedCar(null);
      if (e.key === "ArrowRight")
        setActiveImageIndex((i) => (i + 1) % selectedCar.images.length);
      if (e.key === "ArrowLeft")
        setActiveImageIndex(
          (i) => (i - 1 + selectedCar.images.length) % selectedCar.images.length
        );
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCar]);

  const brands = useMemo(
    () => Array.from(new Set(cars.map((c) => c.brand))).filter(Boolean),
    [cars]
  );
  const types = useMemo(
    () => Array.from(new Set(cars.map((c) => c.category))).filter(Boolean),
    [cars]
  );
  const fuels = useMemo(
    () => Array.from(new Set(cars.map((c) => c.fuel))).filter(Boolean),
    [cars]
  );

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      if (brandFilter !== "All" && car.brand !== brandFilter) return false;
      if (typeFilter !== "All" && car.category !== typeFilter) return false;
      if (fuelFilter !== "All" && car.fuel !== fuelFilter) return false;
      if (
        transmissionFilter !== "All" &&
        car.transmission !== transmissionFilter
      )
        return false;
      return true;
    });
  }, [cars, brandFilter, typeFilter, fuelFilter, transmissionFilter]);

  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    setActiveImageIndex(0);
  };

  const handleBook = (car: Car) => {
    setSelectedCar(null);
    router.push(`/contact?car=${encodeURIComponent(car.name)}`);
  };

  const resetFilters = () => {
    setBrandFilter("All");
    setTypeFilter("All");
    setFuelFilter("All");
    setTransmissionFilter("All");
  };

  return (
    <section id="cars" className="pb-12 md:pb-16 bg-white">
      {/* ── Dark Automotive Banner Header ── */}
      <div className="relative bg-[#0a0a0a] pt-10 pb-16 md:pt-12 md:pb-20 overflow-hidden">
        <Image
          src="/images/hero-desktop.jpg"
          alt="FORVEX DRIVES Fleet"
          fill
          unoptimized
          className="object-cover object-right opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.92) 100%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl text-white mb-3"
            style={{ fontWeight: 600 }}
          >
            Our <span style={{ color: "#DBAE56" }}>Cars</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-xl mx-auto">
            Explore our handpicked cars, maintained for performance, comfort and
            reliability.
          </p>
        </div>
      </div>

      {/* ── Floating Filter Bar ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-9 relative z-20 mb-10 md:mb-12">
        <div
          className="bg-white p-3 sm:p-4 shadow-lg border border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          style={{ borderRadius: "4px" }}
        >
          {/* Brand */}
          <FilterDropdown
            value={brandFilter}
            onChange={setBrandFilter}
            ariaLabel="Filter by brand"
            icon={<CarIcon size={14} />}
            options={[
              { value: "All", label: "All Brands" },
              ...brands.map((b) => ({ value: b, label: b })),
            ]}
          />

          {/* Type */}
          <FilterDropdown
            value={typeFilter}
            onChange={setTypeFilter}
            ariaLabel="Filter by type"
            icon={<CarIcon size={14} />}
            options={[
              { value: "All", label: "All Types" },
              ...types.map((t) => ({ value: t, label: t })),
            ]}
          />

          {/* Fuel */}
          <FilterDropdown
            value={fuelFilter}
            onChange={setFuelFilter}
            ariaLabel="Filter by fuel type"
            icon={<Fuel size={14} />}
            options={[
              { value: "All", label: "Fuel Type" },
              ...fuels.map((f) => ({ value: f, label: f })),
            ]}
          />

          {/* Transmission */}
          <FilterDropdown
            value={transmissionFilter}
            onChange={setTransmissionFilter}
            ariaLabel="Filter by transmission"
            icon={<Settings2 size={14} />}
            options={[
              { value: "All", label: "Transmission" },
              { value: "Automatic", label: "Automatic" },
              { value: "Manual", label: "Manual" },
            ]}
          />

          {/* Search / Reset button */}
          <button
            type="button"
            onClick={() => {
              const grid = document.getElementById("cars-grid");
              if (grid) grid.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white transition-all hover:brightness-95"
            style={{ backgroundColor: "#C59835", borderRadius: "3px" }}
          >
            <Search size={15} />
            Search Cars
          </button>
        </div>
      </div>

      {/* ── Car Grid ── */}
      <div
        id="cars-grid"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {filteredCars.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(previewLimit
                ? filteredCars.slice(0, previewLimit)
                : filteredCars
              ).map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  onSelect={handleSelectCar}
                  onBook={handleBook}
                />
              ))}
            </div>

            {previewLimit && (
              <div className="mt-7 text-center">
                <Link
                  href="/cars"
                  className="inline-flex items-center gap-1.5 text-sm font-normal text-black hover:text-[#DBAE56] transition-colors"
                >
                  View All Cars
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </>
        ) : (
          <div
            className="bg-white border border-gray-100 py-14 text-center"
            style={{ borderRadius: "10px" }}
          >
            <p className="text-gray-500 text-sm mb-3">
              No vehicles match your selected filters.
            </p>
            <button
              onClick={resetFilters}
              className="btn-gold px-5 py-2 text-xs"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {selectedCar && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedCar(null)}
        >
          <div
            className="bg-white w-full max-w-5xl max-h-[92vh] overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
            style={{ borderRadius: "4px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedCar(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-30 w-9 h-9 bg-black/80 text-white flex items-center justify-center hover:bg-black transition-colors"
              style={{ borderRadius: "3px" }}
            >
              <X size={18} />
            </button>

            {/* ── LEFT: Image Gallery ── */}
            <div className="flex flex-col bg-black md:w-[55%] flex-shrink-0">
              <div
                className="relative w-full"
                style={{ height: "clamp(220px, 42vw, 400px)" }}
              >
                <Image
                  src={selectedCar.images[activeImageIndex]}
                  alt={`${selectedCar.name} photo ${activeImageIndex + 1}`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 55vw"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
                {selectedCar.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveImageIndex(
                          (i) =>
                            (i - 1 + selectedCar.images.length) %
                            selectedCar.images.length
                        )
                      }
                      aria-label="Previous"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                      style={{ borderRadius: "6px" }}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() =>
                        setActiveImageIndex(
                          (i) => (i + 1) % selectedCar.images.length
                        )
                      }
                      aria-label="Next"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
                      style={{ borderRadius: "6px" }}
                    >
                      <ChevronRight size={18} />
                    </button>
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded">
                      {activeImageIndex + 1} / {selectedCar.images.length}
                    </span>
                  </>
                )}
              </div>

              {selectedCar.images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto bg-[#0d0d0d] flex-shrink-0">
                  {selectedCar.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-12 flex-shrink-0 overflow-hidden transition-all border-2 ${
                        idx === activeImageIndex
                          ? "border-[#DBAE56] opacity-100"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                      style={{ borderRadius: "4px" }}
                    >
                      <Image
                        src={img}
                        alt={`thumb ${idx + 1}`}
                        fill
                        unoptimized
                        sizes="64px"
                        style={{ objectFit: "cover" }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── RIGHT: Specifications ── */}
            <div className="flex flex-col flex-1 overflow-y-auto">
              <div className="p-5 sm:p-7 flex flex-col h-full">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#DBAE56] mb-1">
                    {selectedCar.brand}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-black mb-1">
                    {selectedCar.model} {selectedCar.variant}
                  </h3>
                  <p className="text-base font-bold text-[#DBAE56] mb-5">
                    {selectedCar.expectedPrice}
                  </p>

                  <div className="divide-y divide-gray-100">
                    {[
                      ["Brand", selectedCar.brand],
                      ["Model", selectedCar.model],
                      ["Variant", selectedCar.variant],
                      ["Transmission", selectedCar.transmission],
                      ["Colour", selectedCar.colour],
                      ["Fuel", selectedCar.fuel],
                      ["Year", String(selectedCar.year)],
                      ["KMs Driven", selectedCar.kmsDriven],
                      ["Registration", selectedCar.registration],
                      ["Ownership", selectedCar.ownership],
                      ["Service History", selectedCar.serviceHistory],
                      [
                        "Accident / Replacement",
                        selectedCar.accidentOrReplacement,
                      ],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="py-2.5 flex items-start justify-between gap-3"
                      >
                        <span className="text-gray-400 text-xs flex-shrink-0">
                          {label}
                        </span>
                        <span className="text-black text-xs font-semibold text-right leading-snug">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleBook(selectedCar)}
                  className="mt-6 w-full py-3 text-sm font-semibold text-black transition-all hover:brightness-90"
                  style={{ backgroundColor: "#DBAE56", borderRadius: "3px" }}
                >
                  Inquire About This Vehicle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
