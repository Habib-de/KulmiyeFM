import React, { useRef, useState } from "react";
import { FaPlay, FaPause, FaArrowDown } from "react-icons/fa";
import NewsStrip from "./NewsStrip";
import OnAirToast from "./OnAirToast";
import WeatherChip from "./WeatherChip"; // <-- NEW
import { YOUTUBE_URL } from "../config";
import PrayerTimes from "./PrayerTimes";

// Paste your live stream link here (e.g. from your streaming host).
// While it is empty, the big button scrolls to Contact instead.
const STREAM_URL = "";

const stats = [
  { value: "24/7", label: "On air" },
  { value: "1500 W", label: "Transmission" },
  { value: "4", label: "Languages" },
  { value: "9+", label: "Team members" },
];

const bars = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const Hero = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      audio.removeAttribute("src"); // drop the buffer so "play" rejoins the live broadcast
      audio.load();
      setPlaying(false);
      return;
    }
    try {
      setError(false);
      audio.src = STREAM_URL;
      await audio.play();
      setPlaying(true);
    } catch {
      setError(true);
      setPlaying(false);
    }
  };

  const playButtonClass =
    "relative z-10 grid place-items-center w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-primary text-white shadow-[0_24px_50px_-14px_rgba(47,111,168,0.6)] hover:bg-primary-light hover:scale-105 active:scale-95 transition duration-300";

  const buttonInner = (
    <span className="flex flex-col items-center gap-1">
      {playing ? <FaPause className="text-2xl sm:text-3xl" /> : <FaPlay className="text-2xl sm:text-3xl translate-x-0.5" />}
      <span className="font-display text-xl sm:text-3xl font-extrabold leading-none">90.9</span>
      <span className="text-xs sm:text-sm font-medium text-white/80">{playing ? "Pause" : "Listen live"}</span>
    </span>
  );

  return (
    <>
    <section id="home" className="hero-soft relative lg:min-h-[100svh] flex items-center overflow-hidden">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-8 md:pt-32 md:pb-14">
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-8 items-center">
          {/* Text */}
          <div className="min-w-0 text-center lg:text-left">
            
            {/* --- NEW: WEATHER CHIP --- */}
            <div className="flex justify-center lg:justify-start mb-4 fade-up" style={{ animationDelay: "0.05s" }}>
              <WeatherChip showForecast={false} />
            </div>
            {/* -------------------------- */}

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3">
              <NewsStrip />
              <PrayerTimes />
            </div>
            <h1 className="fade-up font-display font-extrabold text-dark text-5xl sm:text-6xl lg:text-7xl leading-[1.02]" style={{ animationDelay: "0.1s" }}>
              <span className="relative inline-block">
                Hoyga Xogta
                <svg
                  className="absolute left-0 -bottom-2 w-full h-3"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8 Q 50 1 100 6 T 197 5"
                    fill="none"
                    stroke="#F2B04A"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength="1"
                    className="draw"
                  />
                </svg>
              </span>
            </h1>
            <p className="fade-up mt-4 font-display text-lg sm:text-2xl font-semibold text-primary" style={{ animationDelay: "0.2s" }}>
              Kulmiye FM, Garissa
            </p>

            <p className="fade-up mt-4 text-base md:text-lg text-ink/75 max-w-xl mx-auto lg:mx-0 leading-relaxed" style={{ animationDelay: "0.3s" }}>
              News, education and culture for North Eastern Kenya and Somali listeners
              everywhere. Tune in any hour of the day.
            </p>

            {/* Buttons: always on one line */}
            <div className="fade-up mt-6 flex flex-row gap-2.5 sm:gap-3 justify-center lg:justify-start" style={{ animationDelay: "0.4s" }}>
              <a
                href="#about"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 border-primary/20 text-primary font-semibold text-sm sm:text-base px-3 sm:px-7 py-3 sm:py-3.5 rounded-full hover:bg-white hover:-translate-y-0.5 transition-all duration-300"
              >
                About the station
                <FaArrowDown className="text-xs" />
              </a>
              <a
                href="#contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center whitespace-nowrap bg-secondary text-dark font-semibold text-sm sm:text-base px-3 sm:px-7 py-3 sm:py-3.5 rounded-full hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300"
              >
                Advertise with us
              </a>
            </div>
          </div>

          {/* Radio dial */}
          <div className="fade-up relative mx-auto grid place-items-center w-[min(58vw,26rem)] aspect-square" style={{ animationDelay: "0.3s" }}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="ring" style={{ animationDelay: `${i * 2}s` }} />
            ))}

            {/* Slowly turning tuner dial with a gold marker */}
            <svg viewBox="0 0 100 100" className="absolute inset-[3%] w-[94%] h-[94%] animate-[spin_70s_linear_infinite]" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#2F6FA8" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="0.6 3.2" />
              <circle cx="50" cy="2" r="2.6" fill="#F2B04A" />
            </svg>

            <span className="absolute inset-[14%] rounded-full border border-primary/15 bg-white/60" />
            <span className="absolute inset-[26%] rounded-full border border-primary/15 bg-white/70" />

            {STREAM_URL ? (
              <button onClick={toggle} className={playButtonClass} aria-label={playing ? "Pause live stream" : "Play live stream"}>
                {buttonInner}
              </button>
            ) : (
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={playButtonClass}
                aria-label="Listen live on YouTube"
              >
                {buttonInner}
              </a>
            )}

            {/* Equalizer bars */}
            <div className="absolute bottom-[8%] flex items-end gap-1 h-5 sm:h-6" aria-hidden="true">
              {bars.map((i) => (
                <span
                  key={i}
                  className={`eq-bar w-1 sm:w-1.5 h-full rounded-full ${playing ? "bg-secondary" : "bg-primary-light/70"}`}
                  style={{ animationDelay: `${(i % 5) * 0.15 + i * 0.05}s`, animationDuration: playing ? "0.9s" : "1.8s" }}
                />
              ))}
            </div>

            {error && (
              <p className="absolute -bottom-8 text-sm text-ink/70" role="status">
                The stream could not start. Please try again.
              </p>
            )}
            <audio ref={audioRef} preload="none" />
          </div>
        </div>

        {/* Facts: one compact row on every screen */}
        <dl className="fade-up mt-8 md:mt-14 grid grid-cols-4 gap-1 sm:gap-6 border-t border-primary/10 pt-5 md:pt-8 text-center lg:text-left" style={{ animationDelay: "0.5s" }}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[11px] sm:text-sm text-ink/60 leading-tight">{s.label}</dt>
              <dd className="font-display text-lg sm:text-3xl font-extrabold text-dark mt-0.5">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <OnAirToast />
    </>
  );
};

export default Hero;