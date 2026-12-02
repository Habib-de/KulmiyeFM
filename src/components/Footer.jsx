import React, { useState } from "react";
import {
  FaFacebook,
  FaYoutube,
  FaGlobe,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { FACEBOOK_URL, YOUTUBE_URL } from "../config";
import LegalModal from "./LegalModal";

const MAP_OPEN =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("North-End Plaza, Kismayu Road, Garissa, Kenya");

const CA_KENYA_URL = "https://www.ca.go.ke";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Coverage", href: "#coverage" },
  { name: "Programs", href: "#programs" },
  { name: "News", href: "#news" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  { icon: <FaFacebook />, href: FACEBOOK_URL, label: "Facebook" },
  { icon: <FaYoutube />, href: YOUTUBE_URL, label: "YouTube" },
  { icon: <FaGlobe />, href: "https://www.kulmiyefm.net", label: "Website" },
];

const legalLinks = [
  { key: "privacy", label: "Privacy Policy" },
  { key: "terms", label: "Terms of Use" },
  { key: "cookies", label: "Cookie Notice" },
  { key: "editorial", label: "Editorial Policy" },
];

const Footer = () => {
  const [legal, setLegal] = useState(null); // null | "privacy" | "terms" | "cookies" | "editorial"

  return (
    <footer className="relative bg-dark text-white/70 border-t-4 border-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 md:pt-14 pb-4 md:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:gap-8 mb-5 md:mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home" className="inline-block bg-white rounded-2xl px-3 py-1.5 mb-3 md:mb-4" aria-label="Kulmiye FM, back to top">
              <img src="/logo.png" alt="Kulmiye FM" width="560" height="162" className="h-8 md:h-11 w-auto" />
            </a>
            <p className="text-[13px] md:text-sm leading-relaxed max-w-md">
              <span className="md:hidden">
                Garissa's trusted radio station for North Eastern Kenya and the Somali diaspora.
              </span>
              <span className="hidden md:inline">
                A regional radio station broadcasting from Garissa, Kenya, serving North
                Eastern Kenya and the Somali-speaking diaspora with trusted news, culture
                and community programming.
              </span>
            </p>

            <div className="hidden md:flex gap-3 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 text-white grid place-items-center hover:bg-secondary hover:text-dark transition-all duration-300 hover:-translate-y-1"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="hidden md:block text-white font-bold mb-3">Quick links</h4>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 md:block md:space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-[13px] md:text-sm hover:text-secondary transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="hidden md:block text-white font-bold mb-3">Reach us</h4>
            <ul className="space-y-1.5 md:space-y-3 text-[13px] md:text-sm">
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-secondary mt-1 shrink-0" />
                <a href={MAP_OPEN} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
                  North-End Plaza, 2nd Floor, Kismayu Road, Garissa
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaPhone className="text-secondary mt-1 shrink-0" />
                <a href="tel:+254720377915" className="hover:text-secondary transition-colors">
                  +254 720 377 915
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FaEnvelope className="text-secondary mt-1 shrink-0" />
                <a href="mailto:kulmiye.multimedia@gmail.com" className="hover:text-secondary transition-colors break-all">
                  kulmiye.multimedia@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/10 mb-3 md:mb-5" />

        {/* Legal row */}
        <nav
          aria-label="Legal"
          className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mb-3 md:mb-4 text-[11px] md:text-xs"
        >
          {legalLinks.map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={() => setLegal(l.key)}
              className="hover:text-secondary transition-colors"
            >
              {l.label}
            </button>
          ))}
          {/* <a
            href={CA_KENYA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
          >
            CA Kenya ↗
          </a> */}
        </nav>

        <div className="flex flex-col md:flex-row justify-between items-center gap-0.5 md:gap-2 text-[11px] md:text-sm text-white/50 text-center">
          <div>
            © {new Date().getFullYear()} Kulmiye Multimedia Centre Limited
            <span className="hidden md:inline">. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-1.5 md:gap-2">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-secondary rounded-full animate-pulse" />
            Regulated by the Communications Authority of Kenya
          </div>
        </div>
      </div>

      {legal && (
        <LegalModal open initialTab={legal} onClose={() => setLegal(null)} />
      )}
    </footer>
  );
};

export default Footer;