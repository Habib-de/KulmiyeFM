import React from "react";
import { FaBullseye, FaEye } from "react-icons/fa";

const cards = [
  {
    icon: <FaBullseye />,
    title: "Our mission",
    text: "To inform, educate, entertain and inspire our audiences through quality broadcasting, credible journalism and programmes that support community development, cultural values and social awareness.",
    style: "bg-white text-dark border border-primary/10",
    iconStyle: "bg-mist text-primary",
    textStyle: "text-ink/75",
  },
  {
    icon: <FaEye />,
    title: "Our vision",
    text: "To become a leading and trusted multimedia organisation in the Horn of Africa, recognised for excellence in journalism, broadcasting and community engagement.",
    style: "bg-white text-dark border border-primary/10",
    iconStyle: "bg-mist text-primary",
    textStyle: "text-ink/75",
  },
];

const MissionVision = () => (
  <section className="relative py-14 md:py-24 bg-light overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-8 md:mb-12 max-w-2xl">
        What we work towards
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((c, i) => (
          <div
            key={c.title}
            className={`reveal group relative overflow-hidden rounded-3xl p-6 md:p-10 ${c.style}`}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            {/* Glow on hover */}
            <div className="absolute -inset-1 bg-secondary opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500" />
            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-secondary group-hover:w-full transition-all duration-500" />
            <div className={`relative w-14 h-14 rounded-full grid place-items-center text-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ${c.iconStyle}`}>
              {c.icon}
            </div>
            <h3 className="relative text-2xl md:text-3xl font-extrabold mb-4">{c.title}</h3>
            <p className={`relative leading-relaxed text-base ${c.textStyle}`}>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MissionVision;