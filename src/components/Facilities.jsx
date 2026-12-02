import React from "react";
import {
  FaMicrophone,
  FaTruck,
  FaUsers,
  FaHeadphones,
  FaCheckCircle,
} from "react-icons/fa";

const items = [
  {
    icon: <FaMicrophone />,
    title: "Broadcasting Studio",
    desc: "Fully equipped production studio in Garissa.",
  },
  {
    icon: <FaHeadphones />,
    title: "Professional Equipment",
    desc: "Audio consoles, microphones and recording gear.",
  },
  {
    icon: <FaTruck />,
    title: "OB Van",
    desc: "Outside broadcasting van for live outdoor coverage.",
  },
  {
    icon: <FaUsers />,
    title: "Dedicated Team",
    desc: "6 full-time and 3 part-time staff members.",
  },
];

const standards = [
  "Accurate, balanced and responsible journalism",
  "Professionalism and editorial integrity",
  "Cultural diversity and respect for human dignity",
  "Compliance with Kenyan media laws and regulations",
];

const Facilities = () => (
  <section id="facilities" className="relative py-14 md:py-24 bg-white overflow-hidden">

    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="reveal mb-8 md:mb-12 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
          Behind the mic
        </h2>
        <p className="text-ink/70 text-base md:text-lg">
          The studio, equipment and people that keep Kulmiye FM on air.
        </p>
      </div>

      {/* Facility cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 md:mb-14">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="reveal group relative bg-light border border-primary/10 rounded-3xl p-4 sm:p-6 card-lift text-center"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-full bg-primary text-white grid place-items-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="font-display font-bold text-dark mb-2">{item.title}</h3>
            <p className="text-sm text-ink/70">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Editorial standards */}
      <div className="reveal relative rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-mist" />
        <div className="relative z-10 p-5 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary text-dark grid place-items-center text-xl">
              <FaCheckCircle />
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-dark">
              Editorial standards
            </h3>
          </div>

          <p className="text-ink/75 max-w-3xl mb-6 leading-relaxed">
            Kulmiye FM is committed to accurate, balanced and responsible journalism.
            We uphold professionalism, editorial integrity, cultural diversity and
            respect for human dignity, while complying with applicable media laws and
            regulations in Kenya.
          </p>

          <ul className="grid sm:grid-cols-2 gap-4">
            {standards.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <FaCheckCircle className="text-primary mt-1 shrink-0" />
                <span className="text-ink/85">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Facilities;