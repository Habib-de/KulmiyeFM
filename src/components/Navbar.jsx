import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { FaNewspaper, FaYoutube, FaHeadphones } from "react-icons/fa";
import { HiNewspaper } from "react-icons/hi2";
import { YOUTUBE_URL } from "../config";
import useNews from "../hooks/useNews";
import ThemeToggle from "./ThemeToggle";
import { isRecent } from "../lib/news";

const navItems = [
  { name: "Home", id: "home" },
  { name: "News", id: "news" },
  { name: "About", id: "about" },
  { name: "Coverage", id: "coverage" },
  { name: "Programs", id: "programs" },
  { name: "Community", id: "community" },
  { name: "Contact", id: "contact" },
];

// Sections without their own menu link count towards the nearest one
const spyMap = {
  home: "home",
  about: "about",
  coverage: "coverage",
  languages: "coverage",
  programs: "programs",
  news: "news",
  community: "community",
  facilities: "community",
  advertising: "community",
  contact: "contact",
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const linkRefs = useRef({});
  const { items: newsItems } = useNews();
  const hasFreshNews = newsItems.some((it) => isRecent(it));

  // Shadow + background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that is in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(spyMap[e.target.id]);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    Object.keys(spyMap).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Slide the highlight pill under the active link
  const moveIndicator = useCallback(() => {
    const el = linkRefs.current[active];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [active]);

  useLayoutEffect(() => {
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    document.fonts?.ready.then(moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [moveIndicator]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-white/90 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(47,111,168,0.45)] border-b border-primary/5"
            : "bg-transparent"
        }`}
      >
        <nav
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-[4.5rem]"
          }`}
          aria-label="Main"
        >
                    {/* Logo + Frequency */}
          <a 
            href="#home" 
            onClick={close} 
            className="flex flex-col items-center justify-center shrink-0 group" 
            aria-label="Kulmiye FM, home"
          >
            <img
              src="/logo.png"
              alt="Kulmiye FM"
              width="560"
              height="162"
              className={`w-auto transition-all duration-300 ${scrolled ? "h-7 sm:h-8" : "h-9 sm:h-10"}`}
            />
            <span className="text-[10px] sm:text-xs font-bold text-primary tracking-widest mt-0.5 group-hover:text-primary-light transition-colors">
              90.9 FM
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative flex items-center">
              <span
                className="absolute -bottom-0.5 h-[3px] rounded-full bg-secondary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  left: indicator.left + 16,
                  width: Math.max(indicator.width - 32, 0),
                  opacity: indicator.ready ? 1 : 0,
                }}
                aria-hidden="true"
              />
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  ref={(el) => (linkRefs.current[item.id] = el)}
                  aria-current={active === item.id ? "page" : undefined}
                  className={`relative z-10 px-4 py-2 text-[15px] font-semibold transition-colors duration-300 ${
                    active === item.id ? "text-primary" : "text-ink/70 hover:text-primary"
                  }`}
                >
                  {item.name}
                  {item.id === "news" && hasFreshNews && (
                    <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-secondary" aria-label="New" />
                  )}
                </a>
              ))}
            </div>

                        <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary text-dark px-5 py-2.5 rounded-full text-sm font-semibold hover:brightness-105 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaHeadphones />
              Listen live
            </a>
          </div>

          {/* Phone: social icons in the bar + animated hamburger */}
          <div className="lg:hidden flex items-center gap-0.5">
            <a
  href="#news"
  onClick={close}
  aria-label="Go to News section"
  className="relative w-10 h-10 grid place-items-center rounded-full text-primary text-lg hover:bg-primary/10 active:bg-primary/15 transition-colors"
>
  <HiNewspaper className="w-5 h-5" />
  {hasFreshNews && (
    <span
      className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary ring-2 ring-white"
      aria-label="New"
    />
  )}
</a>

            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kulmiye FM on YouTube"
              className="w-10 h-10 grid place-items-center rounded-full text-primary text-xl hover:bg-primary/10 active:bg-primary/15 transition-colors"
            >
              <FaYoutube />
            </a>
          <button
            className="relative w-11 h-11 rounded-full hover:bg-primary/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-6 -ml-3 rounded-full bg-dark transition-all duration-300 ${
                isOpen ? "rotate-45" : "-translate-y-[7px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-6 -ml-3 -mt-px rounded-full bg-dark transition-all duration-300 ${
                isOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-6 -ml-3 rounded-full bg-dark transition-all duration-300 ${
                isOpen ? "-rotate-45" : "translate-y-[6px]"
              }`}
            />
          </button>
          </div>
        </nav>
      </header>

      {/* Desktop only: light/dark tab stuck to the right edge, middle of the screen */}
      <div className="hidden lg:block fixed right-0 top-1/2 -translate-y-1/2 z-40">
        <ThemeToggle className="w-12 h-12 rounded-l-2xl bg-white border border-r-0 border-primary/15 shadow-lg shadow-primary/20 hover:bg-primary/10" />
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-dark/30 backdrop-blur-sm" onClick={close} />

        <div
          className={`absolute top-0 inset-x-0 bg-white shadow-2xl rounded-b-3xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="pt-[5.25rem] pb-5 px-4">
            <ul className="space-y-1">
              {navItems.map((item, i) => (
                <li
                  key={item.id}
                  className={`transition-all duration-300 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
                  style={{ transitionDelay: isOpen ? `${120 + i * 45}ms` : "0ms" }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={close}
                    aria-current={active === item.id ? "page" : undefined}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                      active === item.id ? "bg-mist text-primary" : "text-ink/80 active:bg-mist"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-5 rounded-full transition-colors ${
                        active === item.id ? "bg-secondary" : "bg-transparent"
                      }`}
                    />
                    {item.name}
                    {item.id === "news" && hasFreshNews && (
                      <span className="w-2 h-2 rounded-full bg-secondary" aria-label="New" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div
              className={`mt-4 pt-4 border-t border-primary/10 transition-all duration-300 ${
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
              }`}
              style={{ transitionDelay: isOpen ? "420ms" : "0ms" }}
            >
              <div className="flex gap-2.5">
                                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex-1 flex items-center justify-center gap-2 bg-secondary text-dark py-3.5 rounded-2xl font-semibold active:scale-[0.98] transition"
                >
                  <FaHeadphones /> Listen live
                </a>
                <ThemeToggle className="w-[3.25rem] h-[3.25rem] rounded-2xl bg-mist" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;