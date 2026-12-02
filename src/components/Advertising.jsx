import React from "react";
import {
  FaBullhorn,
  FaHandshake,
  FaChartLine,
  FaMicrophone,
  FaCalendarCheck,
  FaTag,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  { icon: <FaBullhorn />, label: "Radio advertising" },
  { icon: <FaHandshake />, label: "Programme sponsorship" },
  { icon: <FaChartLine />, label: "Promotional campaigns" },
  { icon: <FaMicrophone />, label: "Production services" },
  { icon: <FaCalendarCheck />, label: "Event coverage" },
];

const facts = ["90.9 FM", "24/7 on air", "4 languages"];

const Advertising = () => (
  <section id="advertising" className="relative py-14 md:py-24 bg-light overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="reveal bg-white border border-primary/10 rounded-3xl p-5 md:p-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-12 items-center">
        {/* Pitch */}
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {facts.map((f) => (
              <span key={f} className="bg-mist text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
                {f}
              </span>
            ))}
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-3">
            Advertise with Kulmiye FM
          </h2>
          <p className="text-ink/75 leading-relaxed mb-5 max-w-md">
            Reach listeners across Garissa, Wajir, Tana River and the Somali-speaking
            diaspora. We work with businesses, institutions and development agencies.
          </p>

          <div className="flex flex-row flex-wrap gap-2.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold text-sm sm:text-base px-5 sm:px-6 py-3 rounded-full hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
            >
              Start a partnership <FaArrowRight className="text-xs" />
            </a>
            <a
              href="tel:+254720377915"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary/20 text-primary font-semibold text-sm sm:text-base px-5 sm:px-6 py-3 rounded-full hover:bg-mist hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaPhoneAlt className="text-xs" /> Call us
            </a>
          </div>
        </div>

        {/* Services: small tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {services.map((s) => (
            <a
              key={s.label}
              href="#contact"
              className="group flex flex-col items-start gap-3 bg-mist rounded-2xl p-3.5 sm:p-4 card-lift"
            >
              <span className="w-10 h-10 rounded-full bg-white text-primary grid place-items-center text-base group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                {s.icon}
              </span>
              <span className="text-sm font-semibold text-dark leading-snug">{s.label}</span>
            </a>
          ))}

          {/* Call to action tile */}
          <a
            href="#contact"
            className="group flex flex-col items-start gap-3 bg-secondary/30 rounded-2xl p-3.5 sm:p-4 card-lift"
          >
            <span className="w-10 h-10 rounded-full bg-secondary text-dark grid place-items-center text-base group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
              <FaTag />
            </span>
            <span className="text-sm font-semibold text-dark leading-snug">Ask for a quote</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Advertising;