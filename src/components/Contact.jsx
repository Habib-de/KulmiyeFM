import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaFacebook,
  FaYoutube,
  FaDirections,
  FaPhoneAlt,
  FaMusic,
} from "react-icons/fa";

import { FACEBOOK_URL, YOUTUBE_URL } from "../config";
import RequestSongModal from "./RequestSongModal";

const ADDRESS =
  "North-End Plaza, 2nd Floor, Kismayu Road, Garissa (Opposite Garissa Referral Hospital)";
const MAP_QUERY = "North-End Plaza, Kismayu Road, Garissa, Kenya";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_OPEN = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const MAP_NAVIGATE = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

const rows = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Address",
    links: [{ text: ADDRESS, href: MAP_OPEN }],
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    links: [
      { text: "+254 720 377 915", href: "tel:+254720377915" },
      { text: "+254 798 333 939", href: "tel:+254798333939" },
    ],
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    links: [{ text: "kulmiye.multimedia@gmail.com", href: "mailto:kulmiye.multimedia@gmail.com" }],
  },
];

const socials = [
  { icon: <FaFacebook />, label: "Facebook", href: FACEBOOK_URL },
  { icon: <FaYoutube />, label: "YouTube", href: YOUTUBE_URL },
  { icon: <FaGlobe />, label: "Website", href: "https://www.kulmiyefm.net" },
];

const Contact = () => {
  const [reqOpen, setReqOpen] = useState(false);

  return (
    <section id="contact" className="relative py-14 md:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="reveal mb-5 md:mb-8 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-3">Contact us</h2>
          <p className="text-ink/70 text-base md:text-lg">
            Questions, feedback or partnership ideas? We would love to hear from you.
          </p>
        </div>

        {/* Quick actions: one compact horizontal row on every screen */}
<div className="reveal flex flex-row gap-1.5 sm:gap-3 mb-5 md:mb-8">
  <a
    href="tel:+254720377915"
    className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-primary text-white font-semibold text-[11px] sm:text-base px-2 sm:px-8 py-2.5 sm:py-3.5 rounded-full hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
  >
    <FaPhoneAlt className="text-[10px] sm:text-sm shrink-0" /> Call us
  </a>
  <a
    href="mailto:xabiiib0790@gmail.com"
    className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-secondary text-dark font-semibold text-[11px] sm:text-base px-2 sm:px-8 py-2.5 sm:py-3.5 rounded-full hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300"
  >
    <FaEnvelope className="text-[10px] sm:text-sm shrink-0" /> Email us
  </a>
  <button
    type="button"
    onClick={() => setReqOpen(true)}
    className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white border-2 border-primary/20 text-primary font-semibold text-[11px] sm:text-base px-2 sm:px-8 py-2.5 sm:py-3.5 rounded-full hover:bg-mist hover:-translate-y-0.5 transition-all duration-300"
  >
    <FaMusic className="text-[10px] sm:text-sm shrink-0" /> Request a song
  </button>
</div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-4 lg:gap-6 items-stretch">
          {/* Details in one card */}
          <div className="reveal bg-mist rounded-3xl p-4 sm:p-6 flex flex-col">
            <ul>
              {rows.map((r) => {
                const single = r.links.length === 1;
                return (
                  <li
                    key={r.label}
                    className="group relative flex items-start gap-3 py-3 border-b border-primary/10 first:pt-0"
                  >
                    <span className="shrink-0 w-10 h-10 rounded-full bg-white text-primary grid place-items-center group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                      {r.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-ink/60 mb-0.5">{r.label}</div>
                      <div className="flex flex-col">
                        {r.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className={`text-sm sm:text-[15px] font-semibold text-dark break-words hover:text-primary transition-colors ${
                              single ? "after:absolute after:inset-0 after:rounded-2xl" : "relative z-10"
                            }`}
                          >
                            {l.text}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3 pt-4 mt-auto">
              <span className="text-sm text-ink/60 mr-1">Follow us</span>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white text-primary grid place-items-center text-lg hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="reveal bg-mist rounded-3xl p-2.5 sm:p-3 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden bg-white aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[18rem]">
              <iframe
                title="Kulmiye FM location on Google Maps"
                src={MAP_EMBED}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={MAP_NAVIGATE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 sm:mt-3 inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-light hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaDirections /> Navigate with Google Maps
            </a>
          </div>
        </div>
      </div>

      <RequestSongModal open={reqOpen} onClose={() => setReqOpen(false)} />
    </section>
  );
};

export default Contact;