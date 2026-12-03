import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaBroadcastTower, FaArrowRight, FaChevronLeft, FaChevronRight, FaWhatsapp } from "react-icons/fa";
import useNews from "../hooks/useNews";
import { formatDate, isRecent } from "../lib/news";

// ---- Settings ----
const AUTO_SECONDS = 6; // how long each group of cards stays before sliding on
const MAX_IN_CAROUSEL = 30; // most recent stories placed in the carousel
const OLDER_LIMIT = 12;
const GAP = 16; // space between cards (px)
// ------------------

/* ---------- card ---------- */

const NewsCard = ({ item, index = 0, reveal = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const Wrapper = item.link ? "a" : "article";
  const wrapperProps = item.link ? { href: item.link, target: "_blank", rel: "noopener noreferrer" } : {};

  // ADD THIS FUNCTION HERE
  const shareOnWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = item.link || window.location.href;
    const text = `*${item.title}*\n\n${item.text || ""}\n\nRead more: ${url}\n\n_Shared from Kulmiye FM 90.9_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <Wrapper
      {...wrapperProps}
      className={`${reveal ? "reveal" : ""} group w-full flex sm:flex-col bg-white rounded-3xl overflow-hidden border border-primary/10 card-lift`}
      style={reveal ? { transitionDelay: `${index * 70}ms` } : undefined}
    >
      <div className="relative w-28 sm:w-full shrink-0 sm:aspect-[16/9] min-h-[7rem] bg-mist overflow-hidden">
        {item.image && !imgFailed ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-primary/30 text-3xl">
            <FaBroadcastTower />
          </div>
        )}
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col min-w-0">
        {formatDate(item) && (
          <div className="text-xs font-semibold text-primary mb-1">{formatDate(item)}</div>
        )}
        <h3 className="font-display font-bold text-dark text-[15px] sm:text-lg leading-snug line-clamp-2 mb-1.5">
          {item.title}
        </h3>
        {item.text && (
          <p className="text-xs sm:text-sm text-ink/70 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {item.text}
          </p>
        )}
                <div className="flex items-center justify-between mt-2.5">
          {item.link ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Read more
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </span>
          ) : (
            <span />
          )}
          
          {/* WhatsApp Share Button */}
          <button
            onClick={shareOnWhatsApp}
            aria-label="Share on WhatsApp"
            className="relative z-10 w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] grid place-items-center hover:bg-[#25D366] hover:text-white transition-colors"
          >
            <FaWhatsapp className="text-sm" />
          </button>
        </div>
      </div>
    </Wrapper>
  );
};

/* ---------- carousel controls: < dots > ---------- */

const Controls = ({ className, page, pages, onPrev, onNext, onDot }) => {
  if (pages < 2) return null;
  const btn =
    "w-10 h-10 rounded-full bg-white border border-primary/15 text-primary grid place-items-center hover:bg-primary hover:text-white transition-colors";
  return (
    <div className={`items-center gap-3 ${className}`}>
      <button type="button" onClick={onPrev} aria-label="Previous news" className={btn}>
        <FaChevronLeft className="text-sm" />
      </button>

      {pages <= 7 ? (
        <div className="flex items-center gap-1.5">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onDot(i)}
              aria-label={`Go to page ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${i === page ? "w-6 bg-primary" : "w-2 bg-primary/25"}`}
            />
          ))}
        </div>
      ) : (
        <span className="min-w-[3.5rem] text-center text-sm font-semibold text-ink/70">
          {page + 1} / {pages}
        </span>
      )}

      <button type="button" onClick={onNext} aria-label="Next news" className={btn}>
        <FaChevronRight className="text-sm" />
      </button>
    </div>
  );
};

/* ---------- carousel ---------- */

function usePerView() {
  const get = () => {
    if (typeof window === "undefined") return 1;
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 640px)").matches) return 2;
    return 1;
  };
  const [perView, setPerView] = useState(get);
  useEffect(() => {
    const queries = [window.matchMedia("(min-width: 1024px)"), window.matchMedia("(min-width: 640px)")];
    const update = () => setPerView(get());
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return perView;
}

const NewsCarousel = ({ items }) => {
  const perView = usePerView();
  const pages = Math.max(1, Math.ceil(items.length / perView));
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);

  const pageRef = useRef(0);
  const hoverRef = useRef(false);
  const pauseUntil = useRef(0);
  pageRef.current = page;

  const goTo = useCallback(
    (p, instant = false) => {
      const el = trackRef.current;
      if (!el) return;
      const target = el.children[Math.min(p * perView, el.children.length - 1)];
      if (target) el.scrollTo({ left: target.offsetLeft, behavior: instant ? "auto" : "smooth" });
      setPage(p);
    },
    [perView]
  );
  const goToRef = useRef(goTo);
  goToRef.current = goTo;

  // Keep the dots right when someone swipes by hand
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    let idx = 0;
    let best = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.scrollLeft);
      if (d < best) {
        best = d;
        idx = i;
      }
    });
    setPage(atEnd ? pages - 1 : Math.min(pages - 1, Math.floor(idx / perView)));
  };

  // Start again from the first cards when the screen size changes
  useEffect(() => {
    goToRef.current(0, true);
  }, [perView]);

  // Slide on by itself
  useEffect(() => {
    if (pages < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (hoverRef.current || document.visibilityState !== "visible" || Date.now() < pauseUntil.current) return;
      goToRef.current((pageRef.current + 1) % pages);
    }, AUTO_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [pages]);

  const pauseForUser = () => {
    pauseUntil.current = Date.now() + 8000; // after a manual move, wait 8 seconds
  };
  const step = (delta) => {
    pauseForUser();
    goTo((page + delta + pages) % pages);
  };
  const jump = (p) => {
    pauseForUser();
    goTo(p);
  };

  const basis = `calc((100% - ${(perView - 1) * GAP}px) / ${perView})`;
  const controlProps = { page, pages, onPrev: () => step(-1), onNext: () => step(1), onDot: jump };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest news"
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
      onFocus={() => (hoverRef.current = true)}
      onBlur={() => (hoverRef.current = false)}
      onTouchStart={pauseForUser}
      onWheel={pauseForUser}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative flex overflow-x-auto snap-x snap-mandatory py-4 -my-4"
        style={{ gap: GAP, scrollbarWidth: "none" }}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            className="snap-start flex"
            style={{ flex: `0 0 ${basis}` }}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <NewsCard item={item} />
          </div>
        ))}
      </div>

      {/* arrows and dots under the cards */}
      <Controls {...controlProps} className="flex justify-center mt-5" />
    </div>
  );
};

/* ---------- section ---------- */

const LatestNews = () => {
  const { items, status } = useNews();
  const [showOlder, setShowOlder] = useState(false);
    const [lang, setLang] = useState("en");

  // Split into "last 24 hours" and "earlier"
    const { recent, older } = useMemo(() => {
    const now = Date.now();
    const langItems = items.filter((it) => it.lang === lang); // Filter by language here
    return {
      recent: langItems.filter((it) => isRecent(it, now)).slice(0, MAX_IN_CAROUSEL),
      older: langItems.filter((it) => !isRecent(it, now)).slice(0, OLDER_LIMIT),
    };
  }, [items, lang]); // Add 'lang' to the dependencies

  const statusMessage = {
    unconfigured: "News is coming soon. Check back shortly.",
    error: "We could not load the news right now. Please try again later.",
  }[status];

  return (
    <section id="news" className="relative py-14 md:py-24 bg-mist overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="reveal mb-8 md:mb-12 max-w-2xl flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4">
              Latest news
            </h2>
            <p className="text-ink/70 text-base md:text-lg">
              Updates, announcements and stories from the Kulmiye FM newsroom.
            </p>
          </div>
          
          {/* Language Toggle */}
          <div className="flex bg-mist p-1 rounded-full w-fit shrink-0">
            <button
              onClick={() => setLang("en")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                lang === "en" ? "bg-primary text-white shadow-sm" : "text-ink/60 hover:text-dark"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("so")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                lang === "so" ? "bg-primary text-white shadow-sm" : "text-ink/60 hover:text-dark"
              }`}
            >
              Somali
            </button>
          </div>
        </div>

        {status === "loading" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex sm:flex-col bg-white rounded-3xl overflow-hidden border border-primary/10 animate-pulse">
                <div className="w-28 sm:w-full min-h-[7rem] sm:aspect-[16/9] bg-primary/10" />
                <div className="p-4 flex-1 space-y-2.5">
                  <div className="h-3 w-20 bg-primary/10 rounded" />
                  <div className="h-4 w-4/5 bg-primary/10 rounded" />
                  <div className="h-3 w-full bg-primary/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {statusMessage && (
          <div className="bg-white border border-primary/10 rounded-3xl p-6 text-center text-ink/70" role="status">
            {statusMessage}
          </div>
        )}

        {status === "ready" && (
          <>
            {recent.length > 0 ? (
              <NewsCarousel items={recent} />
            ) : (
              <div className="bg-white border border-primary/10 rounded-3xl p-6 sm:p-8 text-center" role="status">
                <span className="mx-auto mb-3 w-12 h-12 rounded-full bg-mist text-primary grid place-items-center text-xl">
                  <FaBroadcastTower />
                </span>
                <p className="font-display font-bold text-dark text-lg mb-1">No new updates right now</p>
                <p className="text-ink/70 max-w-md mx-auto">
                  We will be back soon with the latest news and updates. Keep listening on 90.9 FM.
                </p>
              </div>
            )}

            {older.length > 0 && (
              <div className="mt-8">
                <div className="text-center">
                  {/* <button
                    onClick={() => setShowOlder(!showOlder)}
                    className="inline-flex items-center gap-2 bg-white border border-primary/15 text-primary font-semibold px-6 py-3 rounded-full hover:bg-primary hover:text-white transition-colors duration-300"
                  >
                    {showOlder ? "Hide earlier news" : "Show earlier news"}
                  </button> */}
                </div>
                {showOlder && (
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                    {older.map((item, i) => (
                      <NewsCard key={item.id} item={item} index={i} reveal />
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default LatestNews;