"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

const InstagramIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Car Collection", href: "/cars" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: YoutubeIcon, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Image
              src="/images/logo.png"
              alt="FORVEX DRIVES"
              width={220}
              height={220}
              className="h-24 md:h-28 w-auto object-contain mb-4 scale-110 origin-left"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Handpicked pre-owned luxury, SUV and executive cars inspected for
              quality, transparency and performance.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-white/15 text-gray-300 hover:border-[#DBAE56] hover:text-[#DBAE56] transition-all duration-200"
                  style={{ borderRadius: "3px" }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-sm text-white mb-5"
              style={{ fontWeight: 600, letterSpacing: "0.05em" }}
            >
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-gray-400 hover:text-[#DBAE56] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="text-sm text-white mb-5"
              style={{ fontWeight: 600, letterSpacing: "0.05em" }}
            >
              CONTACT US
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/919048444981"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-[#DBAE56] transition-colors"
                >
                  <MessageCircle size={15} className="mt-0.5 flex-shrink-0 text-[#DBAE56]" />
                  <span>+91 9048 444 981 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919048444981"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-[#DBAE56] transition-colors"
                >
                  <Phone size={15} className="mt-0.5 flex-shrink-0 text-[#DBAE56]" />
                  <span>+91 9048 444 981</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@forvexdrives.ae"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-[#DBAE56] transition-colors"
                >
                  <Mail size={15} className="mt-0.5 flex-shrink-0 text-[#DBAE56]" />
                  <span>info@forvexdrives.ae</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-[#DBAE56]" />
                <span>Kerala, India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t border-white/10"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">
            &copy; 2026 Forvex Drives. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Kerala, India
          </p>
        </div>
      </div>
    </footer>
  );
}

