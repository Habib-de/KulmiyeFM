import React, { useState } from "react";
import ModalShell from "./ModalShell";
import { FaMapMarkedAlt, FaSignal, FaUserTie } from "react-icons/fa";

const REGIONS = {
  garissa: {
    name: "Garissa",
    towns: ["Garissa Town", "Madogo", "Hulugho", "Fafi", "Ijara"],
    freq: "90.9 FM",
    path: "M120 200 L180 180 L200 220 L160 260 L110 240 Z", // adjust to map coords
    centroid: { x: 155, y: 220 },
  },
  wajir: {
    name: "Wajir",
    towns: ["Wajir Town", "Habaswein", "Eldas", "Tarbaj", "Griftu"],
    freq: "90.9 FM",
    path: "M180 160 L230 140 L250 180 L220 200 L180 180 Z",
    centroid: { x: 210, y: 175 },
  },
  tanaRiver: {
    name: "Tana River",
    towns: ["Hola", "Bura", "Garsen", "Madogo", "Bangal"],
    freq: "90.9 FM",
    path: "M110 240 L160 260 L140 300 L90 280 Z",
    centroid: { x: 125, y: 265 },
  },
  somalia: {
    name: "Somalia (border regions)",
    towns: ["Dobley", "Bulo Hawo", "Gedo", "Lower Juba"],
    freq: "90.9 FM (partial)",
    path: "M230 160 L300 130 L320 190 L260 240 L220 200 Z",
    centroid: { x: 265, y: 185 },
  },
};

const CoverageMapModal = ({ open, onClose }) => {
  const [active, setActive] = useState(null);
  const region = active ? REGIONS[active] : null;

  return (
    <ModalShell open={open} onClose={onClose} title="Where you can hear us" maxWidth="max-w-3xl">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-4">
        {/* Map */}
        <div className="bg-mist rounded-2xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 400 350" className="w-full h-auto">
            {/* Simple outline of Kenya + Somalia */}
            <path d="M80 120 Q 150 80 220 100 Q 300 90 340 160 Q 350 230 280 280 Q 200 320 120 300 Q 60 260 70 180 Z"
                  fill="#e0ecf5" stroke="#2F6FA8" strokeWidth="2" />
            
            {Object.entries(REGIONS).map(([key, r]) => (
              <g key={key} onClick={() => setActive(key)} className="cursor-pointer">
                <path
                  d={r.path}
                  fill={active === key ? "#2F6FA8" : "#4F94CE"}
                  fillOpacity={active === key ? 1 : 0.65}
                  stroke="#fff"
                  strokeWidth="1.5"
                  className="hover:fill-[#2F6FA8] hover:fill-opacity-100 transition-all"
                />
                <text x={r.centroid.x} y={r.centroid.y} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                  {r.name.split(" ")[0]}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Details */}
        <div className="bg-white border border-primary/10 rounded-2xl p-4">
          {region ? (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-dark text-lg flex items-center gap-2">
                <FaMapMarkedAlt className="text-primary" /> {region.name}
              </h3>
              <div className="text-sm">
                <div className="font-semibold text-dark flex items-center gap-1.5 mb-1">
                  <FaSignal className="text-primary text-xs" /> {region.freq}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-ink/60 mb-1">Towns covered</div>
                <div className="flex flex-wrap gap-1.5">
                  {region.towns.map((t) => (
                    <span key={t} className="text-xs bg-mist px-2 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-ink/60 mb-1 flex items-center gap-1">
                  <FaUserTie className="text-primary" /> Local presenters
                </div>
                <div className="text-sm text-ink/60 italic">
                  Presenter names will be published soon.
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-ink/60 py-8">
              <FaMapMarkedAlt className="mx-auto text-4xl text-primary/30 mb-3" />
              <p className="text-sm">Click a region on the map to see towns, frequency and presenters.</p>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};

export default CoverageMapModal;