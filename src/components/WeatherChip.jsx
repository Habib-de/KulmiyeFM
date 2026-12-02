import React, { useEffect, useState } from "react";
import { FaCloudSun, FaCloud, FaCloudRain, FaSun, FaSnowflake, FaBolt } from "react-icons/fa";

const TOWNS = [
  { name: "Garissa", lat: -0.453, lon: 39.646 },
  { name: "Wajir", lat: 1.747, lon: 40.057 },
  { name: "Hola", lat: -1.5, lon: 40.0 }, // shortened name for mobile
];

function describe(code) {
  if (code === 0) return { label: "Sunny", icon: <FaSun /> };
  if ([1, 2].includes(code)) return { label: "Partly cloudy", icon: <FaCloudSun /> };
  if (code === 3) return { label: "Cloudy", icon: <FaCloud /> };
  if ([45, 48].includes(code)) return { label: "Foggy", icon: <FaCloud /> };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", icon: <FaCloudRain /> };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Rain", icon: <FaCloudRain /> };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: "Snow", icon: <FaSnowflake /> };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", icon: <FaBolt /> };
  return { label: "—", icon: <FaCloud /> };
}

const WeatherChip = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    const lat = TOWNS.map((t) => t.lat).join(",");
    const lon = TOWNS.map((t) => t.lon).join(",");
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=Africa%2FNairobi`;

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error("weather fetch failed");
        return r.json();
      })
      .then((json) => {
        if (!alive) return;
        const arr = Array.isArray(json) ? json : [json];
        setData(arr.map((entry, i) => {
          const cur = entry.current || {};
          return {
            name: TOWNS[i]?.name || `Town ${i + 1}`,
            temp: cur.temperature_2m != null ? Math.round(cur.temperature_2m) : null,
            code: cur.weather_code,
          };
        }));
      })
      .catch(() => { if (alive) setError(true); });

    return () => { alive = false; };
  }, []);

  if (error) return null;
  if (!data) return null;

  return (
    <div className="inline-flex flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-4 text-[10px] sm:text-sm bg-white/50 backdrop-blur-md border border-primary/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 shadow-sm text-ink/80">
      {data.map((t, i) => {
        const d = describe(t.code);
        return (
          <React.Fragment key={t.name}>
            {i > 0 && <span className="text-primary/30">•</span>}
            <span className="flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
              <span className="text-primary" aria-hidden="true">{d.icon}</span>
              <span className="font-semibold text-dark">{t.name}</span>
              <span>{t.temp != null ? `${t.temp}°C` : "—"}</span>
              {/* Hide the condition text (Partly cloudy) on mobile to keep it on one line */}
              <span className="hidden sm:inline">· {d.label}</span>
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default WeatherChip;