import React, { useState } from "react";
import { FaSignal, FaClock, FaMapMarkedAlt, FaGlobe } from "react-icons/fa";
import WeatherChip from "./WeatherChip";
import CoverageMapModal from "./CoverageMapModal"; // <-- NEW
import { YOUTUBE_URL } from "../config";

const items = [
  { icon: <FaSignal />, title: "Frequency", value: "90.9 FM", desc: "Clear signal across the region" },
  { icon: <FaClock />, title: "Broadcasting hours", value: "24 / 7", desc: "Around the clock, every day" },
  { icon: <FaMapMarkedAlt />, title: "Main coverage", value: "Garissa, Wajir, Tana River", desc: "Plus selected areas of Somalia" },
  { icon: <FaGlobe />, title: "Online", value: "Worldwide", desc: "Serving the diaspora globally" },
];

const Coverage = () => {
  const [mapOpen, setMapOpen] = useState(false); // <-- NEW

  return (
    <section id="coverage" className="relative py-14 md:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal mb-8 md:mb-12 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
            Where you can hear us
          </h2>
          <p className="text-ink/70 text-base md:text-lg">
            On the radio across North Eastern Kenya, and online wherever you are.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="reveal group relative bg-mist rounded-3xl p-4 sm:p-6 card-lift overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-primary grid place-items-center text-xl mb-5 group-hover:bg-white/20 group-hover:text-white transition-colors duration-500">
                  {item.icon}
                </span>
                <h3 className="font-display font-bold text-dark group-hover:text-white mb-1 transition-colors">{item.title}</h3>
                <div className="text-base sm:text-lg font-bold text-primary group-hover:text-secondary mb-1 transition-colors">{item.value}</div>
                <p className="text-sm text-ink/65 group-hover:text-white/90 transition-colors">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 rounded-3xl bg-mist px-5 py-5 md:px-10 md:py-7 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-5">
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-primary grid place-items-center text-xl shrink-0">
                <FaSignal />
              </span>
              <div>
                <div className="text-sm text-ink/65">Transmission system</div>
                <div className="text-lg md:text-xl font-bold text-dark">
                  1,500 watts from Madogo Division, Tana River County
                </div>
              </div>
            </div>
            
            {/* NEW: Buttons group (See map + Listen live) */}
            <div className="flex gap-2 sm:gap-3 w-full md:w-auto justify-center">
              <button
                onClick={() => setMapOpen(true)}
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-white border-2 border-primary/20 text-primary font-semibold px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-primary/5 transition-colors text-sm sm:text-base"
              >
                <FaMapMarkedAlt /> See map
              </button>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-primary text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full hover:bg-primary-light transition-colors text-sm sm:text-base"
              >
                Listen live
              </a>
            </div>
          </div>

          {/* Weather for the three towns */}
          <div className="border-t border-primary/10 pt-4">
            <WeatherChip />
          </div>
        </div>
      </div>

      {/* NEW: The Map Modal */}
      <CoverageMapModal open={mapOpen} onClose={() => setMapOpen(false)} />
    </section>
  );
};

export default Coverage;