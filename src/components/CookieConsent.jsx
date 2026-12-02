import React, { useEffect, useState } from "react";
import { FaCookieBite } from "react-icons/fa";
import LegalModal from "./LegalModal";

const KEY = "kfm-cookie-consent";

const CookieConsent = () => {
  const [show, setShow] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      // localStorage blocked: do not nag the user
    }
  }, []);

  const choose = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <>
      <div
        role="region"
        aria-label="Cookie notice"
        className="fixed left-0 right-0 bottom-0 z-[70] p-3 sm:p-4"
      >
        <div className="max-w-3xl mx-auto bg-white border border-primary/15 rounded-2xl shadow-2xl shadow-primary/20 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <FaCookieBite className="text-primary text-xl shrink-0" />
          <p className="text-sm text-ink/80 flex-1">
            We use a few cookies to remember your language and to show the map. No
            advertising or tracking.{" "}
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="font-semibold text-primary underline underline-offset-2 hover:no-underline"
            >
              What cookies?
            </button>
          </p>
          <div className="flex gap-2 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => choose("declined")}
              className="flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-semibold border-2 border-primary/20 text-primary hover:bg-mist transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary-light transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      </div>

      <LegalModal
        open={legalOpen}
        initialTab="cookies"
        onClose={() => setLegalOpen(false)}
      />
    </>
  );
};

export default CookieConsent;