import React, { useEffect, useState } from "react";
import ModalShell from "./ModalShell";
import { FaShieldAlt, FaFileContract, FaCookieBite, FaRegCopyright } from "react-icons/fa";

const TABS = [
  { key: "privacy", label: "Privacy", icon: <FaShieldAlt /> },
  { key: "terms", label: "Terms of Use", icon: <FaFileContract /> },
  { key: "cookies", label: "Cookies", icon: <FaCookieBite /> },
  { key: "editorial", label: "Editorial Policy", icon: <FaRegCopyright /> },
];

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "Kulmiye Multimedia Centre Limited (“Kulmiye FM”, “we”, “us”) respects your privacy. This policy explains what we collect, why we collect it, and the rights you have under the Kenya Data Protection Act 2019.",
      "What we collect: when you submit a song request, shoutout, or the contact form, we receive the name, phone number, location and message you choose to provide. We do not collect payment information on this website.",
      "How we use it: to respond to your request, prepare on-air content, and improve our service. We do not sell your data, and we do not use it for advertising.",
      "Sharing: we do not share your personal information with third parties, except where required by Kenyan law or with your explicit consent.",
      "Retention: song-request and contact records are kept for up to 12 months. You may ask us to delete your records at any time by writing to kulmiye.multimedia@gmail.com.",
      "Your rights: under the Kenya Data Protection Act 2019 you may request access to, correction of, or deletion of your personal data, and you may object to its processing. To exercise any of these rights, email kulmiye.multimedia@gmail.com.",
      
    ],
  },
  terms: {
    title: "Terms of Use",
    body: [
      "By visiting kulmiyefm.net you agree to these terms. If you do not agree, please do not use this website.",
      "Content on this site is provided for information and entertainment. While we try to keep everything accurate and current, we cannot guarantee that every item is free of error.",
      "All logos, text, audio and images on this site are owned by Kulmiye Multimedia Centre Limited or used with permission. You may not reproduce them for commercial use without our written permission.",
      "Links to third-party websites (for example YouTube, Facebook, Google Maps, Cloudinary) are provided for convenience. We are not responsible for their content or practices.",
      "We may change these terms at any time. Continued use of the site after changes means you accept the updated terms.",
      "These terms are governed by the laws of Kenya. Any dispute shall be resolved in the courts of Kenya.",
    ],
  },
  cookies: {
    title: "Cookie Notice",
    body: [
      "This website uses a small number of cookies and similar technologies. We do not use advertising or tracking cookies.",
      "Essential cookies we set:",
      "• kfm-lang — remembers your language choice (English / Somali / Swahili). Lasts until you clear your browser storage.",
      "• kfm-cookie-consent — remembers your Accept / Decline choice on this banner so we do not ask every visit.",
      "You can clear or block cookies at any time through your browser settings. Clearing cookies simply resets this site to its defaults — nothing is lost from your side.",
    ],
  },
  editorial: {
    title: "Editorial Policy",
    body: [
      "Kulmiye FM is committed to accurate, balanced and responsible journalism.",
      "Independence: editorial decisions are made by our newsroom, free from commercial or political influence.",
      "Corrections: we correct significant errors promptly and transparently. To report an error, email kulmiye.multimedia@gmail.com.",
      "Complaints: any person may complain about content that we have published or aired. Complaints are reviewed by our editorial standards team and answered within 14 days.",
      "Right of reply: where a person or organisation is criticised, we offer a fair opportunity to respond before publication where possible.",
      "Sources: we protect the identity of confidential sources and we do not pay for interviews.",
      "Compliance: we follow the Kenya Information and Communications Act, the Media Council Act, and applicable regulations issued by the Communications Authority of Kenya.",
    ],
  },
};

const LegalModal = ({ open, initialTab = "privacy", onClose }) => {
  const [tab, setTab] = useState(initialTab);

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  const c = CONTENT[tab];

  return (
    <ModalShell open={open} onClose={onClose} title="Legal & policies" maxWidth="max-w-2xl">
      <div className="flex flex-wrap gap-2 mb-5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            aria-pressed={tab === t.key}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold transition-colors ${
              tab === t.key ? "bg-primary text-white" : "bg-mist text-primary hover:bg-primary/10"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <h3 className="font-display font-bold text-dark text-lg mb-3">{c.title}</h3>
      <div className="space-y-3 text-sm text-ink/80 leading-relaxed">
        {c.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <p className="text-xs text-ink/50 mt-6">
        Last updated:{" "}
        {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long" })}.
        Questions?{" "}
        <a className="text-primary font-semibold" href="mailto:kulmiye.multimedia@gmail.com">
          Email us
        </a>
        .
      </p>
    </ModalShell>
  );
};

export default LegalModal;