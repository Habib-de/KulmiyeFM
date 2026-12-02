import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import useNews from "../hooks/useNews";
import { isRecent } from "../lib/news";

const MAX_HEADLINES = 5; // how many recent headlines take turns
const SECONDS_PER_HEADLINE = 3;

// A small tappable line at the top of the hero. With several recent
// headlines it changes by itself every few seconds, like a slideshow.
const NewsStrip = () => {
  const { items } = useNews();
  const recent = items.filter((it) => isRecent(it)).slice(0, MAX_HEADLINES);
  const count = recent.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (count < 2 || paused) return;
    // People who prefer less motion get a still headline
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), SECONDS_PER_HEADLINE * 1000);
    return () => clearInterval(timer);
  }, [count, paused]);

  if (!count) return null;
  const current = recent[index % count];

  return (
    <div className="fade-up mb-3 min-w-0 max-w-full">
      <a
        href="#news"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="group flex w-full max-w-lg mx-auto lg:mx-0 lg:w-fit lg:max-w-full items-center gap-2.5 rounded-full lg:rounded-[1.4rem] bg-white border border-secondary/60 pl-1.5 pr-4 py-1.5 shadow-sm hover:shadow-md transition-shadow"
        aria-label={`Latest news: ${current.title}`}
      >
        <span className="shrink-0 rounded-full bg-secondary text-dark text-xs font-bold px-2.5 py-1">Latest</span>

        {/* All headlines sit in the same spot; only the current one is visible.
            Phone: one line with "...". Desktop: the full headline, wrapping if long. */}
        <span className="grid min-w-0 flex-1 overflow-hidden text-left">
          {recent.map((it, i) => {
            const active = i === index % count;
            return (
              <span
                key={it.id}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 min-w-0 truncate text-sm font-medium text-dark lg:whitespace-normal lg:overflow-visible lg:text-clip ${
                  active ? "strip-in" : "invisible"
                }`}
              >
                {it.title}
              </span>
            );
          })}
        </span>

        {count > 1 && (
          <span className="shrink-0 flex items-center gap-1" aria-hidden="true">
            {recent.map((it, i) => (
              <span
                key={it.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index % count ? "w-4 bg-secondary" : "w-1.5 bg-primary/25"
                }`}
              />
            ))}
          </span>
        )}

        <FaArrowRight className="shrink-0 text-xs text-primary group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};

export default NewsStrip;