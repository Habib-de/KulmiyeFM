import React, { useEffect, useState } from "react";

// ---- Settings: change these numbers to adjust the pop-up ----
const MAX_PER_DAY = 5; // most times one visitor's browser will see it each day
const VISIBLE_MS = 2000; // how long it stays on screen (2000 = 2 seconds)
const FIRST_DELAY = [6000, 15000]; // first appearance: random wait after the page opens (ms)
const NEXT_DELAY = [45000, 120000]; // later appearances: random wait between them (ms)
const SLIDE_MS = 500; // time to slide in (and out)
// --------------------------------------------------------------

const STORE_KEY = "kfm-onair-toast-v1";
const rand = ([min, max]) => min + Math.random() * (max - min);
const todayKey = () => new Date().toLocaleDateString("en-CA"); // 2026-11-29

function readCount() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    return saved && saved.date === todayKey() ? saved.count : 0;
  } catch {
    return 0;
  }
}

function writeCount(count) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ date: todayKey(), count }));
  } catch {
    /* storage unavailable: the per-visit limit below still applies */
  }
}

// A small message that slides in from the right edge, stays briefly, then leaves.
const OnAirToast = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let timer;
    let hideTimer;
    let cancelled = false;
    let shownThisVisit = readCount();

    const schedule = (delay) => {
      timer = setTimeout(run, delay);
    };

    const run = () => {
      if (cancelled) return;
      // Never pop up while the tab is in the background
      if (document.visibilityState !== "visible") return schedule(10000);

      const total = Math.max(readCount(), shownThisVisit);
      if (total >= MAX_PER_DAY) return;

      shownThisVisit = total + 1;
      writeCount(shownThisVisit);
      setShown(true);
      hideTimer = setTimeout(() => setShown(false), SLIDE_MS + VISIBLE_MS);

      if (shownThisVisit < MAX_PER_DAY) schedule(rand(NEXT_DELAY));
    };

    if (shownThisVisit < MAX_PER_DAY) schedule(rand(FIRST_DELAY));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!shown}
      style={{ transitionDuration: `${SLIDE_MS}ms` }}
      className={`fixed right-0 bottom-6 z-[60] pointer-events-none transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <div className="flex items-center gap-2.5 bg-white border border-r-0 border-primary/10 rounded-l-2xl shadow-lg shadow-primary/15 pl-4 pr-5 py-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-70" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
        </span>
        <span className="text-sm font-semibold text-primary whitespace-nowrap">On air now, 90.9 FM</span>
      </div>
    </div>
  );
};

export default OnAirToast;