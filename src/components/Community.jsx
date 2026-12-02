import React from "react";
import {
  FaStar,
  FaDove,
  FaChild,
  FaHandsWash,
  FaShieldAlt,
  FaGraduationCap,
} from "react-icons/fa";

const initiatives = [
  {
    title: "Garissa Got Talent",
    desc: "Showcasing and nurturing local talent across the region.",
    icon: <FaStar />,
  },
  {
    title: "Garissa Peace & Unity",
    desc: "Promoting harmony, dialogue and coexistence in our community.",
    icon: <FaDove />,
  },
  {
    title: "Weekly Kids Programme",
    desc: "Fun, educational content made for our youngest listeners.",
    icon: <FaChild />,
  },
  {
    title: "Sanitation & Public Health",
    desc: "Raising awareness on hygiene and community health practices.",
    icon: <FaHandsWash />,
  },
  {
    title: "GBV Awareness",
    desc: "Standing against gender-based violence through education.",
    icon: <FaShieldAlt />,
  },
  {
    title: "Twende Shule",
    desc: "Encouraging school enrolment and access to education.",
    icon: <FaGraduationCap />,
  },
];

const Community = () => (
  <section id="community" className="relative py-14 md:py-24 bg-light overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="reveal mb-8 md:mb-12 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
          More than a radio station
        </h2>
        <p className="text-ink/70 text-base md:text-lg">
          Kulmiye FM works alongside the community to build a stronger, healthier and
          more united Garissa.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {initiatives.map((item, i) => (
          <div
            key={item.title}
            className="reveal group relative bg-white border border-primary/10 rounded-3xl p-4 sm:p-6 hover:bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-mist text-primary grid place-items-center text-xl mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
              {item.icon}
            </span>
            <h3 className="font-display font-bold text-dark text-lg mb-1.5">{item.title}</h3>
            <p className="text-ink/70 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Community;