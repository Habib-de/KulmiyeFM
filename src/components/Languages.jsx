import React, { useEffect, useRef, useState } from "react";

const languages = [
  { name: "Somali", percent: 60, color: "#2F6FA8", flag: "🇸🇴" },
  { name: "Swahili", percent: 25, color: "#F2B04A", flag: "🇰🇪" },
  { name: "English", percent: 10, color: "#4F94CE", flag: "🌍" },
  { name: "Borana", percent: 5, color: "#A9C9E6", flag: "🗣️" },
];

const Languages = () => {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Work out where each slice starts on the ring (ring length = 100)
  let start = 0;
  const slices = languages.map((l) => {
    const s = { ...l, start };
    start += l.percent;
    return s;
  });
  const current = active !== null ? slices[active] : null;

  return (
    <section id="languages" className="relative py-14 md:py-24 bg-light overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="reveal mb-8 md:mb-12 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
            Four languages, one station
          </h2>
          <p className="text-ink/70 text-base md:text-lg">
            We broadcast in the languages our listeners speak, wherever they are.
          </p>
        </div>

        <div className="reveal bg-white rounded-3xl p-5 md:p-10 grid md:grid-cols-2 gap-6 md:gap-10 items-center">
          {/* Donut */}
          <div className="relative mx-auto w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72">
            <svg
              viewBox="0 0 42 42"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label="Share of broadcast time by language"
            >
              <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#EEF5FA" strokeWidth="5" />
              {slices.map((s, i) => (
                <circle
                  key={s.name}
                  cx="21"
                  cy="21"
                  r="15.9155"
                  fill="none"
                  stroke={s.color}
                  strokeWidth={active === i ? 6.5 : 5}
                  strokeLinecap="butt"
                  strokeDasharray={visible ? `${s.percent - 1} ${101 - s.percent}` : "0 100"}
                  strokeDashoffset={-s.start}
                  className="cursor-pointer"
                  style={{
                    transition: `stroke-dasharray 1.2s ease-out ${i * 0.2}s, stroke-width 0.25s ease, opacity 0.25s ease`,
                    opacity: active === null || active === i ? 1 : 0.35,
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive(active === i ? null : i)}
                />
              ))}
            </svg>

            {/* Centre label */}
            <div className="absolute inset-0 grid place-items-center pointer-events-none text-center">
              <div>
                {current ? (
                  <>
                    <div className="text-2xl md:text-3xl" aria-hidden="true">{current.flag}</div>
                    <div className="font-display text-3xl md:text-4xl font-extrabold text-dark leading-none mt-1">
                      {current.percent}%
                    </div>
                    <div className="text-sm text-ink/65 mt-1">{current.name}</div>
                  </>
                ) : (
                  <>
                    <div className="font-display text-4xl md:text-5xl font-extrabold text-dark leading-none">4</div>
                    <div className="text-sm text-ink/65 mt-1">languages</div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Legend */}
          <ul className="space-y-1.5 md:space-y-2">
            {slices.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(active === i ? null : i)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 md:py-3 rounded-2xl text-left transition-all duration-300 ${
                    active === i ? "bg-mist translate-x-1" : "hover:bg-mist/60"
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-xl" aria-hidden="true">{s.flag}</span>
                  <span className="flex-1 font-semibold text-dark">{s.name}</span>
                  <span className="font-display text-lg font-extrabold text-primary">{s.percent}%</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Languages;