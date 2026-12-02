import React from "react";
import { FaMapMarkerAlt, FaGlobeAfrica, FaClock, FaBroadcastTower } from "react-icons/fa";

const facts = [
  { icon: <FaClock />, label: "Broadcasting", value: "24 hours, 7 days a week" },
  { icon: <FaBroadcastTower />, label: "Transmission", value: "1,500 watts from Madogo Division, Tana River County" },
  { icon: <FaMapMarkerAlt />, label: "Main studio", value: "Garissa, Kenya" },
  { icon: <FaGlobeAfrica />, label: "Coverage", value: "Garissa, Wajir, Tana River and parts of Somalia" },
];

const About = () => (
  <section id="about" className="relative py-14 md:py-24 bg-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <div className="reveal">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-6">
            A voice from Garissa, heard across the region
          </h2>
          <p className="text-ink/75 text-lg leading-relaxed mb-5 max-w-prose">
            <strong className="text-primary">Kulmiye FM</strong> broadcasts on{" "}
            <strong>90.9 FM</strong> from its main studio in Garissa, Kenya. It is owned and
            run by Kulmiye Multimedia Centre Limited, and brings listeners reliable news,
            education, entertainment and community programmes.
          </p>
          <p className="text-ink/75 text-lg leading-relaxed mb-8 max-w-prose">
            With an office in Nairobi and a rebroadcast in Mogadishu, Somalia, the station
            reaches North Eastern Kenya, neighbouring regions and Somali speakers around
            the world.
          </p>
          <div className="flex flex-nowrap sm:flex-wrap gap-1.5 sm:gap-2.5">
            {["Trusted journalism", "Cultural values", "Community first"].map((tag) => (
              <span key={tag} className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-mist text-primary text-[11px] sm:text-sm font-semibold rounded-full whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="reveal relative">
                    <div className="relative bg-mist rounded-3xl p-5 md:p-8">
          <h3 className="font-display font-bold text-dark text-xl mb-6">Quick facts</h3>
          <ul className="space-y-5">
            {facts.map((f) => (
              <li key={f.label} className="flex items-start gap-4">
                <span className="shrink-0 w-11 h-11 rounded-full bg-white text-primary grid place-items-center">
                  {f.icon}
                </span>
                <div>
                  <div className="text-sm text-ink/60">{f.label}</div>
                  <div className="text-dark font-medium">{f.value}</div>
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;