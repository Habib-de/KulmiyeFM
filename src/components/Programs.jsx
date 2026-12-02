import React from "react";
import {
  FaNewspaper,
  FaBook,
  FaUsers,
  FaChild,
  FaFutbol,
  FaMusic,
  FaBullhorn,
  FaPodcast,
} from "react-icons/fa";

const programs = [
  { icon: <FaNewspaper />, title: "News & Current Affairs", desc: "Reliable, timely news from Kenya and the wider region." },
  { icon: <FaBook />, title: "Religious & Educational", desc: "Faith-based content and educational programming for all ages." },
  { icon: <FaUsers />, title: "Community Development", desc: "Public awareness and development initiatives for the community." },
  { icon: <FaChild />, title: "Children's Programmes", desc: "Fun, safe and educational content made for young listeners." },
  { icon: <FaFutbol />, title: "Sports & Entertainment", desc: "Local and international sports coverage, live and loud." },
  { icon: <FaMusic />, title: "Music & Culture", desc: "Celebrating Somali music, poetry and cultural heritage." },
  { icon: <FaBullhorn />, title: "Business & Advertising", desc: "Sponsorship slots and promotional broadcasting for brands." },
  { icon: <FaPodcast />, title: "BBC Somali", desc: "Selected BBC Somali programmes during scheduled hours." },
];

const Programs = () => (
  <section id="programs" className="relative py-14 md:py-24 bg-white overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="reveal mb-8 md:mb-12 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
          What we air
        </h2>
        <p className="text-ink/70 text-base md:text-lg">
          From hard news to soulful music, a full day of programming for every listener.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {programs.map((p, i) => (
          <div
            key={p.title}
            className="reveal group relative bg-light border border-primary/10 rounded-3xl p-4 sm:p-6 card-lift overflow-hidden"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            {/* Hover colour */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-mist text-primary grid place-items-center text-lg sm:text-xl mb-3 sm:mb-5 transition-all duration-500 group-hover:bg-white/20 group-hover:text-white group-hover:scale-110">
                {p.icon}
              </div>
              <h3 className="font-display font-bold text-dark text-sm sm:text-base mb-1.5 group-hover:text-white transition-colors">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-ink/70 group-hover:text-white/90 transition-colors leading-relaxed">
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Programs;