import React, { useMemo, useState } from "react";
import { Coordinates, CalculationMethod, PrayerTimes as AdhanTimes } from "adhan";
import { FaMoon, FaClock, FaCalendarAlt } from "react-icons/fa";
import ModalShell from "./ModalShell";

const LAT = -0.453;
const LON = 39.646;

const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani",
  "Jumada I", "Jumada II", "Rajab", "Sha'ban",
  "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"
];


const PrayerTimes = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { times, hijri } = useMemo(() => {
    const coords = new Coordinates(LAT, LON);
    const params = CalculationMethod.MuslimWorldLeague();
    const date = new Date();
    const pt = new AdhanTimes(coords, date, params);

    const fmt = (d) =>
      d.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Nairobi",
      });

    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      timeZone: "Africa/Nairobi",
    }).formatToParts(date);

    const day = parts.find((p) => p.type === "day")?.value;
    const month = HIJRI_MONTHS[parseInt(parts.find((p) => p.type === "month")?.value, 10) - 1];
    const year = parts.find((p) => p.type === "year")?.value;
    const hijriDate = `${month} ${day}, ${year} AH`;

    return {
      times: {
        Fajr: fmt(pt.fajr),
        Sunrise: fmt(pt.sunrise),
        Dhuhr: fmt(pt.dhuhr),
        Asr: fmt(pt.asr),
        Maghrib: fmt(pt.maghrib),
        Isha: fmt(pt.isha),
      },
      hijri: hijriDate,
    };
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-md border border-primary/10 rounded-full px-3 py-1.5 text-[11px] sm:text-sm text-ink/80 hover:bg-white shadow-sm transition-colors"
      >
        <FaMoon className="text-primary text-[10px] sm:text-xs" />
        <span className="font-semibold text-dark">Prayer Times</span>
      </button>

      <ModalShell open={isOpen} onClose={() => setIsOpen(false)} title="Prayer Times — Garissa" maxWidth="max-w-sm">
        <div className="text-center mb-5 pb-4 border-b border-primary/10">
          <div className="flex items-center justify-center gap-2 text-primary mb-1">
            <FaCalendarAlt className="text-xs" />
            <span className="text-xs font-bold uppercase tracking-wider">Today</span>
          </div>
          <p className="text-lg font-extrabold text-dark">{hijri}</p>
        </div>

        <ul className="space-y-2">
          {Object.entries(times).map(([name, time]) => (
            <li key={name} className="flex items-center justify-between py-2 border-b border-primary/5 last:border-0">
              <span className="text-sm font-semibold text-dark flex items-center gap-2">
                <FaClock className="text-primary/50 text-xs" /> {name}
              </span>
              <span className="text-sm text-ink/80 font-medium">{time}</span>
            </li>
          ))}
        </ul>

        <p className="text-[10px] text-ink/40 text-center mt-4">
          Muslim World League · Garissa, Kenya
        </p>
      </ModalShell>
    </>
  );
};

export default PrayerTimes;
