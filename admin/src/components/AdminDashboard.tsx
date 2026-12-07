"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Car,
  Images,
  MessageSquareQuote,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Star,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Pencil,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

function resolveImg(url: string) {
  if (!url) return "";
  if (API_BASE && url.startsWith("http://localhost:5000")) {
    return url.replace("http://localhost:5000", API_BASE);
  }
  return url;
}

interface CarItem {
  id: string | number;
  name: string;
  brand: string;
  model: string;
  variant: string;
  category: string;
  transmission: string;
  colour: string;
  fuel: string;
  year: number;
  kmsDriven: string;
  registration: string;
  ownership: string;
  serviceHistory: string;
  accidentOrReplacement: string;
  expectedPrice: string;
  seats: number;
  badge?: string;
  images: string[];
}

interface GalleryItem {
  id: string | number;
  src: string;
  title: string;
  subtitle: string;
}

interface TestimonialItem {
  id: string | number;
  name: string;
  location: string;
  vehicle: string;
  rating: number;
  quote: string;
}

type TabKey = "cars" | "gallery" | "testimonials";

export default function AdminDashboard() {
  const [token, setToken] = useState<string>("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>("cars");
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [cars, setCars] = useState<CarItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  // Car form state
  const [carForm, setCarForm] = useState({
    brand: "",
    model: "",
    variant: "",
    category: "SUV",
    transmission: "Automatic",
    colour: "",
    fuel: "Diesel",
    year: "2020",
    kmsDriven: "",
    registration: "",
    ownership: "1st",
    serviceHistory: "Available",
    accidentOrReplacement: "Nil",
    expectedPrice: "",
    seats: "5",
    badge: "",
  });
  const [editingCarId, setEditingCarId] = useState<string | number | null>(null);
  const [existingCarImages, setExistingCarImages] = useState<string[]>([]);
  const [carFiles, setCarFiles] = useState<File[]>([]);
  const [carPreviews, setCarPreviews] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [carSubmitting, setCarSubmitting] = useState(false);

  const appendCarFiles = (incoming: FileList | File[] | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter((f) =>
      f.type.startsWith("image/")
    );
    if (valid.length === 0) return;
    const newUrls = valid.map((f) => URL.createObjectURL(f));
    setCarFiles((prev) => [...prev, ...valid]);
    setCarPreviews((prev) => [...prev, ...newUrls]);
  };

  const removeCarFile = (idx: number) => {
    URL.revokeObjectURL(carPreviews[idx]);
    setCarFiles((prev) => prev.filter((_, i) => i !== idx));
    setCarPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const makeCoverFile = (idx: number) => {
    if (idx === 0) return;
    setCarFiles((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      return [item, ...copy];
    });
    setCarPreviews((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      return [item, ...copy];
    });
  };

  // Gallery form state
  const [galleryTitle, setGalleryTitle] = useState("");
  const [gallerySubtitle, setGallerySubtitle] = useState("");
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [gallerySubmitting, setGallerySubmitting] = useState(false);

  // Testimonial form state
  const [testimonialForm, setTestimonialForm] = useState({
    name: "",
    location: "",
    vehicle: "",
    rating: "5",
    quote: "",
  });
  const [testimonialSubmitting, setTestimonialSubmitting] = useState(false);

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const loadAll = useCallback(async () => {
    try {
      const [healthRes, carsRes, galleryRes, testRes] = await Promise.all([
        fetch(`${API_BASE}/api/health`),
        fetch(`${API_BASE}/api/cars`),
        fetch(`${API_BASE}/api/gallery`),
        fetch(`${API_BASE}/api/testimonials`),
      ]);
      setBackendOnline(healthRes.ok);
      if (carsRes.ok) setCars(await carsRes.json());
      if (galleryRes.ok) setGallery(await galleryRes.json());
      if (testRes.ok) setTestimonials(await testRes.json());
    } catch {
      setBackendOnline(false);
    }
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const savedToken = localStorage.getItem("forvex_admin_token");
      if (savedToken) setToken(savedToken);
      void loadAll();
    });
    return () => cancelAnimationFrame(frame);
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid email or password.");
      }
      localStorage.setItem("forvex_admin_token", data.token);
      setToken(data.token);
      setLoginPassword("");
      void loadAll();
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Could not connect to backend."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    if (token) {
      fetch(`${API_BASE}/api/admin/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    localStorage.removeItem("forvex_admin_token");
    setToken("");
  };

  const resetCarForm = () => {
    setEditingCarId(null);
    setExistingCarImages([]);
    setCarForm({
      brand: "",
      model: "",
      variant: "",
      category: "SUV",
      transmission: "Automatic",
      colour: "",
      fuel: "Diesel",
      year: "2020",
      kmsDriven: "",
      registration: "",
      ownership: "1st",
      serviceHistory: "Available",
      accidentOrReplacement: "Nil",
      expectedPrice: "",
      seats: "5",
      badge: "",
    });
    carPreviews.forEach((url) => URL.revokeObjectURL(url));
    setCarFiles([]);
    setCarPreviews([]);
  };

  const startEditCar = (car: CarItem) => {
    setEditingCarId(car.id);
    setExistingCarImages(car.images || []);
    setCarForm({
      brand: car.brand || "",
      model: car.model || "",
      variant: car.variant || "",
      category: car.category || "SUV",
      transmission: car.transmission || "Automatic",
      colour: car.colour || "",
      fuel: car.fuel || "Diesel",
      year: String(car.year || 2020),
      kmsDriven: car.kmsDriven || "",
      registration: car.registration || "",
      ownership: car.ownership || "1st",
      serviceHistory: car.serviceHistory || "Available",
      accidentOrReplacement: car.accidentOrReplacement || "Nil",
      expectedPrice: car.expectedPrice || "",
      seats: String(car.seats || 5),
      badge: car.badge || "",
    });
    carPreviews.forEach((url) => URL.revokeObjectURL(url));
    setCarFiles([]);
    setCarPreviews([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeExistingCarImage = (idx: number) => {
    setExistingCarImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const makeExistingCoverImage = (idx: number) => {
    if (idx === 0) return;
    setExistingCarImages((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      return [item, ...copy];
    });
  };

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(carForm).forEach(([k, v]) => fd.append(k, v));
      if (editingCarId !== null) {
        fd.append("existingImages", JSON.stringify(existingCarImages));
      }
      carFiles.forEach((file) => fd.append("images", file));

      const url =
        editingCarId !== null
          ? `${API_BASE}/api/cars/${editingCarId}`
          : `${API_BASE}/api/cars`;
      const method = editingCarId !== null ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save car");
      }
      const saved: CarItem = await res.json();
      if (editingCarId !== null) {
        setCars((prev) => prev.map((c) => (c.id === editingCarId ? saved : c)));
        showToast("success", `${saved.name} updated!`);
      } else {
        setCars((prev) => [saved, ...prev]);
        showToast("success", `${saved.name} added to collection!`);
      }
      resetCarForm();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not connect to backend."
      );
    } finally {
      setCarSubmitting(false);
    }
  };

  const handleDeleteCar = async (id: string | number) => {
    try {
      const res = await fetch(`${API_BASE}/api/cars/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setCars((prev) => prev.filter((c) => c.id !== id));
        showToast("success", "Vehicle removed.");
      }
    } catch {
      showToast("error", "Failed to delete vehicle.");
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryFile) {
      showToast("error", "Please select a photo to upload.");
      return;
    }
    setGallerySubmitting(true);
    try {
      const fd = new FormData();
      fd.append("image", galleryFile);
      fd.append("title", galleryTitle || "Happy Delivery");
      fd.append("subtitle", gallerySubtitle || "Delivered with Forvex Drives");

      const res = await fetch(`${API_BASE}/api/gallery`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to upload photo");
      }
      const created: GalleryItem = await res.json();
      setGallery((prev) => [created, ...prev]);
      setGalleryTitle("");
      setGallerySubtitle("");
      setGalleryFile(null);
      showToast("success", "Delivery photo added to gallery!");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not upload photo."
      );
    } finally {
      setGallerySubmitting(false);
    }
  };

  const handleDeleteGallery = async (id: string | number) => {
    try {
      const res = await fetch(`${API_BASE}/api/gallery/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setGallery((prev) => prev.filter((g) => g.id !== id));
        showToast("success", "Gallery photo removed.");
      }
    } catch {
      showToast("error", "Failed to remove photo.");
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setTestimonialSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/testimonials`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...testimonialForm,
          rating: Number(testimonialForm.rating),
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to add testimonial");
      }
      const created: TestimonialItem = await res.json();
      setTestimonials((prev) => [created, ...prev]);
      setTestimonialForm({
        name: "",
        location: "",
        vehicle: "",
        rating: "5",
        quote: "",
      });
      showToast("success", "Testimonial published!");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not save testimonial."
      );
    } finally {
      setTestimonialSubmitting(false);
    }
  };

  const handleDeleteTestimonial = async (id: string | number) => {
    try {
      const res = await fetch(`${API_BASE}/api/testimonials/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setTestimonials((prev) => prev.filter((t) => t.id !== id));
        showToast("success", "Testimonial removed.");
      }
    } catch {
      showToast("error", "Failed to remove testimonial.");
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#DBAE56] transition-colors";
  const labelClass = "block text-xs font-semibold text-gray-700 mb-1";

  if (!token) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded p-7 sm:p-8 shadow-2xl border border-gray-200">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-11 h-11 rounded bg-black flex items-center justify-center mb-3">
              <Lock size={18} className="text-[#DBAE56]" />
            </div>
            <h1 className="text-xl font-semibold text-black">
              FORVEX DRIVES Admin
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Sign in with your admin email and password
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="forvexadmin@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 p-2.5 rounded">
                <AlertCircle size={14} />
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded text-sm font-semibold bg-[#DBAE56] text-black hover:bg-[#c49a3a] transition-colors disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="bg-black text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="FORVEX DRIVES"
              width={180}
              height={180}
              className="h-14 w-auto object-contain"
              priority
            />
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded bg-[#DBAE56]/15 text-[#DBAE56] border border-[#DBAE56]/30">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  backendOnline === true
                    ? "bg-green-500"
                    : backendOnline === false
                    ? "bg-red-500"
                    : "bg-gray-400"
                }`}
              />
              <span className="text-gray-300 hidden sm:inline">
                {backendOnline === true
                  ? "Backend Connected"
                  : backendOnline === false
                  ? "Backend Offline (start port 5000)"
                  : "Checking..."}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/15 text-gray-200 hover:border-[#DBAE56] hover:text-[#DBAE56] transition-colors"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-md shadow-lg text-sm font-medium bg-black text-white border border-white/15">
          {toast.type === "success" ? (
            <CheckCircle2 size={16} className="text-green-400" />
          ) : (
            <AlertCircle size={16} className="text-red-400" />
          )}
          {toast.text}
        </div>
      )}

      {/* Main */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              { key: "cars", label: "Car Collection", icon: Car, count: cars.length },
              {
                key: "gallery",
                label: "Photo Gallery",
                icon: Images,
                count: gallery.length,
              },
              {
                key: "testimonials",
                label: "Testimonials",
                icon: MessageSquareQuote,
                count: testimonials.length,
              },
            ] as const
          ).map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-all ${
                activeTab === key
                  ? "bg-[#DBAE56] text-black shadow-sm"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
              }`}
            >
              <Icon size={16} />
              {label}
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === key
                    ? "bg-black/15 text-black"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* ── TAB 1: CAR COLLECTION ── */}
        {activeTab === "cars" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-gray-200 h-fit">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-black flex items-center gap-2">
                  {editingCarId !== null ? (
                    <>
                      <Pencil size={18} className="text-[#DBAE56]" />
                      Edit Vehicle
                    </>
                  ) : (
                    <>
                      <Plus size={18} className="text-[#DBAE56]" />
                      Add New Vehicle
                    </>
                  )}
                </h2>
                {editingCarId !== null && (
                  <button
                    type="button"
                    onClick={resetCarForm}
                    className="text-xs font-semibold text-gray-500 hover:text-black underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleAddCar} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Brand *</label>
                    <input
                      required
                      value={carForm.brand}
                      onChange={(e) =>
                        setCarForm({ ...carForm, brand: e.target.value })
                      }
                      placeholder="e.g. Audi"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Model *</label>
                    <input
                      required
                      value={carForm.model}
                      onChange={(e) =>
                        setCarForm({ ...carForm, model: e.target.value })
                      }
                      placeholder="e.g. Q3"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Variant</label>
                    <input
                      value={carForm.variant}
                      onChange={(e) =>
                        setCarForm({ ...carForm, variant: e.target.value })
                      }
                      placeholder="e.g. 35 TDI"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Category</label>
                    <select
                      value={carForm.category}
                      onChange={(e) =>
                        setCarForm({ ...carForm, category: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="SUV">SUV</option>
                      <option value="Luxury">Luxury</option>
                      <option value="Sedan">Sedan</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className={labelClass}>Year</label>
                    <input
                      type="number"
                      value={carForm.year}
                      onChange={(e) =>
                        setCarForm({ ...carForm, year: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Transmission</label>
                    <select
                      value={carForm.transmission}
                      onChange={(e) =>
                        setCarForm({ ...carForm, transmission: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="Automatic">Automatic</option>
                      <option value="Manual">Manual</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Fuel</label>
                    <input
                      value={carForm.fuel}
                      onChange={(e) =>
                        setCarForm({ ...carForm, fuel: e.target.value })
                      }
                      placeholder="Diesel"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Colour</label>
                    <input
                      value={carForm.colour}
                      onChange={(e) =>
                        setCarForm({ ...carForm, colour: e.target.value })
                      }
                      placeholder="e.g. Pearl White"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>KMs Driven</label>
                    <input
                      value={carForm.kmsDriven}
                      onChange={(e) =>
                        setCarForm({ ...carForm, kmsDriven: e.target.value })
                      }
                      placeholder="e.g. 60,000 km"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Registration</label>
                    <input
                      value={carForm.registration}
                      onChange={(e) =>
                        setCarForm({ ...carForm, registration: e.target.value })
                      }
                      placeholder="e.g. Original Kerala"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Ownership</label>
                    <input
                      value={carForm.ownership}
                      onChange={(e) =>
                        setCarForm({ ...carForm, ownership: e.target.value })
                      }
                      placeholder="e.g. 1st"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Service History</label>
                    <input
                      value={carForm.serviceHistory}
                      onChange={(e) =>
                        setCarForm({
                          ...carForm,
                          serviceHistory: e.target.value,
                        })
                      }
                      placeholder="Available"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Accident / Replacement</label>
                    <input
                      value={carForm.accidentOrReplacement}
                      onChange={(e) =>
                        setCarForm({
                          ...carForm,
                          accidentOrReplacement: e.target.value,
                        })
                      }
                      placeholder="Nil"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Expected Price *</label>
                    <input
                      required
                      value={carForm.expectedPrice}
                      onChange={(e) =>
                        setCarForm({
                          ...carForm,
                          expectedPrice: e.target.value,
                        })
                      }
                      placeholder="Rs. 19,50,000/-"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Badge (Optional)</label>
                    <input
                      value={carForm.badge}
                      onChange={(e) =>
                        setCarForm({ ...carForm, badge: e.target.value })
                      }
                      placeholder="e.g. 1st Owner"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Car Photos (Add one by one or drag &amp; drop multiple)
                  </label>

                  {/* Both systems: Drag & drop / multi-select AND one-by-one "+ Add Photo" */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      appendCarFiles(e.dataTransfer.files);
                    }}
                    className={`border-2 border-dashed rounded p-4 transition-colors text-center ${
                      isDragging
                        ? "border-[#DBAE56] bg-[#DBAE56]/5"
                        : "border-gray-200 hover:border-[#DBAE56]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-black text-white text-xs font-semibold cursor-pointer hover:bg-gray-800 transition-colors">
                        <Plus size={14} className="text-[#DBAE56]" />
                        Add Photo (1 by 1)
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            appendCarFiles(e.target.files);
                            e.target.value = "";
                          }}
                        />
                      </label>

                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-gray-200 bg-white text-gray-700 text-xs font-medium cursor-pointer hover:border-[#DBAE56] transition-colors">
                        <Upload size={14} className="text-[#DBAE56]" />
                        Select Multiple / Drop Here
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            appendCarFiles(e.target.files);
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>

                    {existingCarImages.length > 0 && (
                      <div className="mt-4">
                        <p className="text-[11px] font-semibold text-gray-500 mb-1.5 text-left">
                          Existing Photos (First image is the website cover)
                        </p>
                        <div className="grid grid-cols-3 gap-2 text-left">
                          {existingCarImages.map((src, idx) => (
                            <div
                              key={`${src}-${idx}`}
                              className="relative group rounded overflow-hidden border border-gray-200 bg-gray-50"
                            >
                              <img
                                src={resolveImg(src)}
                                alt={`Existing ${idx + 1}`}
                                className="w-full h-16 object-cover"
                              />
                              {idx === 0 ? (
                                <span className="absolute top-1 left-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#DBAE56] text-black">
                                  Cover
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => makeExistingCoverImage(idx)}
                                  className="absolute bottom-1 left-1 text-[9px] font-semibold px-1.5 py-0.5 rounded bg-black/75 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  Set Cover
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => removeExistingCarImage(idx)}
                                aria-label="Remove existing photo"
                                className="absolute top-1 right-1 w-5 h-5 rounded bg-black/75 text-white text-xs flex items-center justify-center hover:bg-red-600"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {carPreviews.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-2 text-left">
                        {carPreviews.map((src, idx) => (
                          <div
                            key={`${src}-${idx}`}
                            className="relative group rounded overflow-hidden border border-gray-200 bg-gray-50"
                          >
                            <img
                              src={src}
                              alt={`Preview ${idx + 1}`}
                              className="w-full h-16 object-cover"
                            />
                            {idx === 0 ? (
                              <span className="absolute top-1 left-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#DBAE56] text-black">
                                Cover
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => makeCoverFile(idx)}
                                className="absolute bottom-1 left-1 text-[9px] font-semibold px-1.5 py-0.5 rounded bg-black/75 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                Set Cover
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removeCarFile(idx)}
                              aria-label="Remove photo"
                              className="absolute top-1 right-1 w-5 h-5 rounded bg-black/75 text-white text-xs flex items-center justify-center hover:bg-red-600"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={carSubmitting}
                  className="w-full py-3 rounded-md text-sm font-semibold bg-[#DBAE56] text-black hover:bg-[#c49a3a] transition-colors disabled:opacity-60"
                >
                  {carSubmitting
                    ? "Saving..."
                    : editingCarId !== null
                    ? "Save Changes"
                    : "Add Vehicle"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-lg font-bold text-black">
                Uploaded Vehicles ({cars.length})
              </h2>
              {cars.length === 0 ? (
                <div className="bg-white p-10 rounded-lg border border-gray-200 text-center text-sm text-gray-400">
                  No vehicles added via backend yet. Use the form on the left to
                  upload your next car.
                </div>
              ) : (
                cars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-white p-4 rounded-lg border border-gray-200 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {car.images[0] ? (
                        <img
                          src={resolveImg(car.images[0])}
                          alt={car.name}
                          className="w-24 h-16 object-cover rounded-md flex-shrink-0"
                        />
                      ) : (
                        <div className="w-24 h-16 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400 flex-shrink-0">
                          No Photo
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-black truncate">
                          {car.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {car.year} • {car.transmission} • {car.kmsDriven} •{" "}
                          {car.images.length} photo(s)
                        </p>
                        <p className="text-xs font-semibold text-[#DBAE56] mt-0.5">
                          {car.expectedPrice}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        onClick={() => startEditCar(car)}
                        aria-label="Edit vehicle"
                        title="Edit vehicle"
                        className="p-2 text-gray-400 hover:text-[#DBAE56] transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteCar(car.id)}
                        aria-label="Delete vehicle"
                        title="Delete vehicle"
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ── TAB 2: PHOTO GALLERY ── */}
        {activeTab === "gallery" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 bg-white p-6 rounded-lg border border-gray-200 h-fit">
              <h2 className="text-lg font-bold text-black mb-5 flex items-center gap-2">
                <Plus size={18} className="text-[#DBAE56]" />
                Add Delivery Photo
              </h2>

              <form onSubmit={handleAddGallery} className="space-y-4">
                <div>
                  <label className={labelClass}>Title</label>
                  <input
                    value={galleryTitle}
                    onChange={(e) => setGalleryTitle(e.target.value)}
                    placeholder="e.g. Audi Q3 Handover"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Subtitle</label>
                  <input
                    value={gallerySubtitle}
                    onChange={(e) => setGallerySubtitle(e.target.value)}
                    placeholder="e.g. Delivered in Kochi"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Delivery Photo *</label>
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-md p-4 cursor-pointer hover:border-[#DBAE56] transition-colors text-xs text-gray-500">
                    <Upload size={16} className="text-[#DBAE56]" />
                    <span>
                      {galleryFile ? galleryFile.name : "Choose delivery photo"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        setGalleryFile(e.target.files?.[0] || null)
                      }
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={gallerySubmitting}
                  className="w-full py-3 rounded-md text-sm font-semibold bg-[#DBAE56] text-black hover:bg-[#c49a3a] transition-colors disabled:opacity-60"
                >
                  {gallerySubmitting ? "Uploading..." : "Upload to Gallery"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-lg font-bold text-black mb-4">
                Uploaded Gallery Photos ({gallery.length})
              </h2>
              {gallery.length === 0 ? (
                <div className="bg-white p-10 rounded-lg border border-gray-200 text-center text-sm text-gray-400">
                  No custom delivery photos uploaded yet.
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {gallery.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                    >
                      <img
                        src={resolveImg(item.src)}
                        alt={item.title}
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-black truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-gray-500 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteGallery(item.id)}
                          aria-label="Delete photo"
                          className="p-1.5 text-gray-400 hover:text-red-600"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 3: TESTIMONIALS ── */}
        {activeTab === "testimonials" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 bg-white p-6 rounded-lg border border-gray-200 h-fit">
              <h2 className="text-lg font-bold text-black mb-5 flex items-center gap-2">
                <Plus size={18} className="text-[#DBAE56]" />
                Add Testimonial
              </h2>

              <form onSubmit={handleAddTestimonial} className="space-y-4">
                <div>
                  <label className={labelClass}>Client Name *</label>
                  <input
                    required
                    value={testimonialForm.name}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g. Arjun Menon"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    value={testimonialForm.location}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        location: e.target.value,
                      })
                    }
                    placeholder="e.g. Kochi, Kerala"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Vehicle Purchased</label>
                    <input
                      value={testimonialForm.vehicle}
                      onChange={(e) =>
                        setTestimonialForm({
                          ...testimonialForm,
                          vehicle: e.target.value,
                        })
                      }
                      placeholder="e.g. Audi Q3"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Rating</label>
                    <select
                      value={testimonialForm.rating}
                      onChange={(e) =>
                        setTestimonialForm({
                          ...testimonialForm,
                          rating: e.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Review Quote *</label>
                  <textarea
                    required
                    rows={4}
                    value={testimonialForm.quote}
                    onChange={(e) =>
                      setTestimonialForm({
                        ...testimonialForm,
                        quote: e.target.value,
                      })
                    }
                    placeholder="Write the customer's review..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={testimonialSubmitting}
                  className="w-full py-3 rounded-md text-sm font-semibold bg-[#DBAE56] text-black hover:bg-[#c49a3a] transition-colors disabled:opacity-60"
                >
                  {testimonialSubmitting ? "Saving..." : "Publish Testimonial"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-lg font-bold text-black">
                Published Testimonials ({testimonials.length})
              </h2>
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white p-5 rounded-lg border border-gray-200 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          className="fill-[#DBAE56] text-[#DBAE56]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 mb-2">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="text-xs font-bold text-black">
                      {t.name}{" "}
                      {t.vehicle && (
                        <span className="text-[#DBAE56] font-semibold">
                          • {t.vehicle}
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-gray-400">{t.location}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteTestimonial(t.id)}
                    aria-label="Delete testimonial"
                    className="p-1.5 text-gray-400 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

