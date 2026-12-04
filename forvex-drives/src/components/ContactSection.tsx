"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cars } from "@/data/cars";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    carSelection: "",
    visitDate: "",
    city: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const carParam = params.get("car");
      if (carParam) {
        setFormData((f) => ({ ...f, carSelection: carParam }));
      }
    });
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ carName: string }>;
      setFormData((f) => ({ ...f, carSelection: custom.detail.carName }));
    };
    window.addEventListener("selectCar", handler);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("selectCar", handler);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const lines = [
      "Hello FORVEX DRIVES, I would like to enquire about a vehicle:",
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      formData.carSelection ? `Vehicle: ${formData.carSelection}` : "",
      formData.visitDate ? `Preferred Visit Date: ${formData.visitDate}` : "",
      formData.city ? `City / Location: ${formData.city}` : "",
      formData.message ? `Message: ${formData.message}` : "",
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/918089816409?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLoading(false);
    setStatus("success");
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      carSelection: "",
      visitDate: "",
      city: "",
      message: "",
    });
  };

  const inputClass =
    "w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#DBAE56] transition-colors bg-white placeholder-gray-400 rounded-sm";

  return (
    <section id="contact" className="py-10 md:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-7">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl text-black"
            style={{ fontWeight: 600 }}
          >
            Interested in a{" "}
            <span style={{ color: "#DBAE56" }}>Vehicle?</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {status === "success" ? (
            <div
              className="text-center py-16 border border-green-100 bg-green-50"
              style={{ borderRadius: "8px" }}
            >
              <CheckCircle
                size={48}
                className="mx-auto mb-4"
                style={{ color: "#22c55e" }}
              />
              <h3
                className="text-xl text-black mb-2"
                style={{ fontWeight: 600 }}
              >
                Inquiry Submitted!
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Thank you! Our team will contact you shortly regarding your
                vehicle inquiry.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="btn-gold px-6 py-2.5 text-sm"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98000 00000"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    Car Selection
                  </label>
                  <select
                    name="carSelection"
                    value={formData.carSelection}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a vehicle</option>
                    {cars.map((car) => (
                      <option key={car.id} value={car.name}>
                        {car.name} – {car.expectedPrice}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    Preferred Visit / Test Drive Date
                  </label>
                  <input
                    type="date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleChange}
                    onFocus={(e) => {
                      e.currentTarget.min = new Date().toISOString().split("T")[0];
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    className="text-xs text-gray-700 block mb-1.5"
                    style={{ fontWeight: 600 }}
                  >
                    City / Location
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Kochi, Calicut, Dubai"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  className="text-xs text-gray-700 block mb-1.5"
                  style={{ fontWeight: 600 }}
                >
                  Message / Inquiry
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ask about price, service history, NOC, or schedule a viewing..."
                  className={inputClass}
                  style={{ resize: "none" }}
                />
              </div>

              {status === "error" && (
                <div
                  className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 p-3 rounded-md"
                >
                  <AlertCircle size={15} />
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full flex items-center justify-center gap-2 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ borderRadius: "3px" }}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Enquiry via WhatsApp
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
