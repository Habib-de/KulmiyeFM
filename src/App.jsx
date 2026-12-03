import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Coverage from "./components/Coverage";
import Languages from "./components/Languages";
import Programs from "./components/Programs";
import LatestNews from "./components/LatestNews";
import Community from "./components/Community";
import Facilities from "./components/Facilities";
import Advertising from "./components/Advertising";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminNews from "./components/AdminNews";
import CookieConsent from "./components/CookieConsent";   // ← NEW
import BackToTop from "./components/BackToTop";
import useDocumentTitle from "./hooks/useDocumentTitle";


const topics = [
  "24/7 broadcasting",
  "Garissa 90.9 FM",
  "News, education and culture",
  "Somali, Swahili, English and Borana",
];

const Marquee = () => (
  <div className="bg-white border-y border-primary/10 text-primary py-3 overflow-hidden marquee-mask" aria-hidden="true">
    <div className="flex w-max animate-marquee">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex shrink-0 items-center gap-10 pr-10 text-sm md:text-[15px] font-medium">
          {topics.map((t) => (
            <span key={t} className="flex items-center gap-3 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

function App() {
  useDocumentTitle();
  // Private page: open the site and add #admin-news to the address
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  if (hash === "#admin-news") return <AdminNews />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <LatestNews />
      <About />
      <MissionVision />
      <Coverage />
      <Languages />
      <Programs />
      <Community />
      <Facilities />
      <Advertising />
      <Contact />
      <Footer />
      <CookieConsent />
      <BackToTop />   {/* ← NEW */}
    </div>
  );
}

export default App;