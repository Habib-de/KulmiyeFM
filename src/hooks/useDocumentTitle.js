import { useEffect } from "react";

// Map the section IDs to nice titles
const TITLES = {
  home: "Kulmiye FM 90.9 | Hoyga Xogta",
  news: "Latest News | Kulmiye FM 90.9",
  about: "About Us | Kulmiye FM 90.9",
  coverage: "Coverage Area | Kulmiye FM 90.9",
  languages: "Languages | Kulmiye FM 90.9",
  programs: "Programs | Kulmiye FM 90.9",
  community: "Community | Kulmiye FM 90.9",
  facilities: "Studio & Facilities | Kulmiye FM 90.9",
  advertising: "Advertise With Us | Kulmiye FM 90.9",
  contact: "Contact Us | Kulmiye FM 90.9",
};

export default function useDocumentTitle() {
  useEffect(() => {
    const updateTitle = () => {
      // Get the section ID from the URL (e.g., "#news" -> "news")
      const hash = window.location.hash.replace("#", "");
      
      // If there's a match in our titles, use it. Otherwise, default to the home title.
      const title = TITLES[hash] || TITLES.home;
      document.title = title;
    };

    // Run once when the page loads
    updateTitle();

    // Also run every time the hash changes (e.g., when clicking a nav link)
    window.addEventListener("hashchange", updateTitle);
    return () => window.removeEventListener("hashchange", updateTitle);
  }, []);
}