import React, { useState, useEffect, useCallback } from "react";
import {
  FaImage,
  FaPaperPlane,
  FaArrowLeft,
  FaCheckCircle,
  FaEdit,
  FaTimes,
  FaChevronRight,
} from "react-icons/fa";
import { NEWS_POST_URL, CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "../adminConfig";

const today = () => new Date().toISOString().slice(0, 10);
const FIELD =
  "w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const LABEL = "block text-sm font-semibold text-dark mb-1.5";

/* ---------- helpers ---------- */

async function callScript(payload) {
  const res = await fetch(NEWS_POST_URL, {
    method: "POST",
    // text/plain avoids a browser pre-check that Google scripts do not answer
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

async function uploadPhoto(file) {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error("Cloudinary is not set up yet. You can paste a photo link instead.");
  }
  if (file.size > 8 * 1024 * 1024) throw new Error("That photo is too big. Please use one under 8 MB.");
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body,
  });
  const data = await res.json();
  if (!res.ok || !data.secure_url) throw new Error(`Photo upload failed: ${data?.error?.message || "unknown error"}`);
  // Ask Cloudinary for a smaller, faster version of the photo
  return data.secure_url.replace("/upload/", "/upload/f_auto,q_auto,w_900/");
}

const ago = (ms) => {
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const h = Math.floor(mins / 60);
  return `${h} h ${mins % 60} min ago`;
};

/* ---------- small shared pieces ---------- */

const Notice = ({ message }) =>
  message ? (
    <div
      role="status"
      className={`rounded-2xl p-3.5 text-sm font-medium flex items-start gap-2 ${
        message.type === "ok" ? "bg-mist text-primary" : "bg-red-50 text-red-700"
      }`}
    >
      {message.type === "ok" && <FaCheckCircle className="mt-0.5 shrink-0" />}
      {message.text}
    </div>
  ) : null;

const PhotoField = ({ value, onChange, onMessage }) => {
  const [uploading, setUploading] = useState(false);

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    onMessage(null);
    try {
      onChange(await uploadPhoto(file));
    } catch (err) {
      onMessage({ type: "error", text: err.message });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <span className={LABEL}>Photo (optional)</span>
      <label className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/25 bg-mist py-5 cursor-pointer text-primary font-semibold hover:bg-primary/5 transition-colors">
        <FaImage />
        {uploading ? "Uploading..." : value ? "Change photo" : "Choose a photo"}
        <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={pick} />
      </label>
      <input
        type="url"
        className={`${FIELD} mt-3`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste a photo link (https://...)"
      />
      {value && (
        <div className="mt-3 flex items-center gap-3">
          <img src={value} alt="" className="w-20 h-20 rounded-2xl object-cover border border-primary/10" />
          <button type="button" onClick={() => onChange("")} className="text-sm font-semibold text-ink/60 hover:text-primary">
            Remove photo
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------- edit modal ---------- */

const EditModal = ({ passcode, setPasscode, onClose, onVerified }) => {
  const [view, setView] = useState("list"); // "list" | "edit"
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const load = useCallback(async () => {
    if (!passcode) return;
    setLoading(true);
    setMessage(null);
    try {
      const data = await callScript({ action: "list", passcode });
      setItems(data.items || []);
      if (onVerified) onVerified(passcode);
      return true;
    } catch (err) {
      setItems([]);
      setMessage({ type: "error", text: err.message || "Could not load the news." });
      return false;
    } finally {
      setLoading(false);
    }
  }, [passcode, onVerified]);

  // Load once when the window opens (if the passcode is already typed)
  useEffect(() => {
    if (passcode) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc closes the window, and the page behind stays still
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const choose = (item) => {
    setSelected(item);
    setForm({
      date: item.date || today(),
      title: item.title,
      text: item.text,
      link: item.link,
      image: item.image,
      show: item.show,
      language: item.language || "en", 
    });
    setMessage(null);
    setView("edit");
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setMessage({ type: "error", text: "Please add a headline." });
    setSaving(true);
    setMessage(null);
    try {
      await callScript({
        action: "update",
        passcode,
        row: selected.row,
        expectTitle: selected.title,
        ...form,
      });
      const ok = await load();
      setView("list");
      if (ok) setMessage({ type: "ok", text: "Saved. The change shows on the website within about 5 minutes." });
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Could not save. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-dark/40 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Edit recent news"
        className="bg-white w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-dark">
            {view === "list" ? "Edit recent news" : "Edit news"}
          </h2>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 grid place-items-center rounded-full text-ink/60 hover:bg-mist">
            <FaTimes />
          </button>
        </div>

        {view === "list" && (
          <div className="space-y-3">
            <p className="text-sm text-ink/70">News posted in the last 24 hours. Choose one to edit.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                load();
              }}
              className="space-y-1.5"
            >
              <label className={LABEL} htmlFor="modal-pass">Passcode</label>
              <div className="flex gap-2">
                <input
                  id="modal-pass"
                  type="password"
                  className={FIELD}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Team passcode"
                  autoComplete="current-password"
                />
                <button
                  type="submit"
                  disabled={loading || !passcode}
                  className="shrink-0 bg-primary text-white font-semibold px-5 rounded-2xl hover:bg-primary-light transition-colors disabled:opacity-60"
                >
                  {loading ? "..." : "Show"}
                </button>
              </div>
            </form>

            <Notice message={message} />

            {loading && <p className="text-sm text-ink/60 py-4 text-center">Loading...</p>}

            {!loading && passcode && items.length === 0 && !message && (
              <p className="text-sm text-ink/70 bg-mist rounded-2xl p-4 text-center">
                No news in the last 24 hours.
              </p>
            )}

            <ul className="space-y-2">
              {items.map((it) => (
                <li key={it.row}>
                  <button
                    type="button"
                    onClick={() => choose(it)}
                    className="w-full flex items-center gap-3 text-left bg-mist hover:bg-primary/10 rounded-2xl p-3.5 transition-colors"
                  >
                    <span className="flex-1 min-w-0">
                      <span className="block font-semibold text-dark truncate">{it.title}</span>
                      <span className="block text-xs text-ink/60 mt-0.5">
                        {it.postedAt ? `Posted ${ago(it.postedAt)}` : it.date}
                        {!it.show && " · Hidden from website"}
                      </span>
                    </span>
                    <FaChevronRight className="text-primary text-sm shrink-0" />
                  </button>
                </li>
              ))}
            </ul>

            {passcode && !loading && items.length > 0 && (
              <button type="button" onClick={load} className="text-sm font-semibold text-primary">
                Refresh list
              </button>
            )}
          </div>
        )}

        {view === "edit" && form && (
          <form onSubmit={save} className="space-y-4">
            <div>
              <label className={LABEL} htmlFor="e-title">Headline</label>
              <input id="e-title" className={FIELD} value={form.title} onChange={set("title")} maxLength={120} required />
            </div>
            <div>
              <label className={LABEL} htmlFor="e-text">Short text</label>
              <textarea id="e-text" rows={3} className={`${FIELD} resize-none`} value={form.text} onChange={set("text")} maxLength={400} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL} htmlFor="e-date">Date</label>
                <input id="e-date" type="date" className={FIELD} value={form.date} onChange={set("date")} />
              </div>
              <div>
                <label className={LABEL} htmlFor="e-link">Link (optional)</label>
                <input id="e-link" type="url" className={FIELD} value={form.link} onChange={set("link")} placeholder="https://..." />
              </div>
            </div>
            <div>
              <label className={LABEL} htmlFor="e-language">Language</label>
              <select id="e-language" className={FIELD} value={form.language || "en"} onChange={set("language")}>
                <option value="en">English</option>
                <option value="so">Somali</option>
              </select>
            </div>

            <PhotoField value={form.image} onChange={(v) => setForm((f) => ({ ...f, image: v }))} onMessage={setMessage} />

            <label className="flex items-center gap-3 bg-mist rounded-2xl p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.show}
                onChange={(e) => setForm((f) => ({ ...f, show: e.target.checked }))}
                className="w-5 h-5 accent-[#2f6fa8]"
              />
              <span className="text-sm font-semibold text-dark">Show this news on the website</span>
            </label>

            <Notice message={message} />

            <div className="flex gap-3">
              <button type="button" onClick={() => { setMessage(null); setView("list"); }} className="flex-1 border-2 border-primary/20 text-primary font-semibold py-3 rounded-full hover:bg-mist transition-colors">
                Back
              </button>
              <button type="submit" disabled={saving} className="flex-1 bg-primary text-white font-semibold py-3 rounded-full hover:bg-primary-light transition-colors disabled:opacity-60">
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

/* ---------- page ---------- */

const AdminNews = () => {
  const [passcode, setPasscode] = useState(() => {
    try {
      return sessionStorage.getItem("kfm-pass") || "";
    } catch {
      return "";
    }
  });
    const [form, setForm] = useState({ date: today(), title: "", text: "", link: "", image: "", language: "en" });
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }
  const [showEdit, setShowEdit] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const notReady = !NEWS_POST_URL;

  const rememberPasscode = (p = passcode) => {
    try {
      sessionStorage.setItem("kfm-pass", p);
    } catch {
      /* ignore */
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setMessage({ type: "error", text: "Please add a headline." });
    setSending(true);
    setMessage(null);
    try {
      await callScript({ passcode, ...form });
      rememberPasscode();
      setForm({ date: today(), title: "", text: "", link: "", image: "" });
      setMessage({ type: "ok", text: "Posted! It will show on the website within about 5 minutes." });
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Could not post. Check your internet and try again." });
    } finally {
      setSending(false);
    }
  };

  const openEditor = () => setShowEdit(true);

  return (
    <div className="min-h-screen bg-light">
      <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-3 mb-6">
          <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
            <FaArrowLeft className="text-xs" /> Back to website
          </a>
          <button
            type="button"
            onClick={openEditor}
            disabled={notReady}
            className="inline-flex items-center gap-2 bg-mist text-primary font-semibold text-sm px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors disabled:opacity-60"
          >
            <FaEdit /> Edit news
          </button>
        </div>

        <h1 className="text-3xl font-extrabold text-dark mb-1">Post news</h1>
        <p className="text-ink/70 mb-6">Fill this in and press Post. The news appears on the website shortly.</p>

        {notReady && (
          <div className="mb-5 rounded-2xl bg-secondary/20 p-4 text-sm text-ink/80">
            Setup is not finished yet: the Google link is missing in <code>src/adminConfig.js</code>.
          </div>
        )}

        <form onSubmit={submit} className="bg-white border border-primary/10 rounded-3xl p-5 sm:p-7 space-y-4">
          <div>
            <label className={LABEL} htmlFor="pass">Passcode</label>
            <input id="pass" type="password" className={FIELD} value={passcode} onChange={(e) => setPasscode(e.target.value)} placeholder="Team passcode" autoComplete="current-password" required />
          </div>

          <div>
            <label className={LABEL} htmlFor="title">Headline</label>
            <input id="title" className={FIELD} value={form.title} onChange={set("title")} maxLength={120} placeholder="What is the news?" required />
          </div>

          <div>
            <label className={LABEL} htmlFor="text">Short text</label>
            <textarea id="text" rows={3} className={`${FIELD} resize-none`} value={form.text} onChange={set("text")} maxLength={400} placeholder="One or two short sentences" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL} htmlFor="date">Date</label>
              <input id="date" type="date" className={FIELD} value={form.date} onChange={set("date")} />
            </div>
            <div>
              <label className={LABEL} htmlFor="link">Link (optional)</label>
              <input id="link" type="url" className={FIELD} value={form.link} onChange={set("link")} placeholder="https://..." />
            </div>
          </div>

          <div>
            <label className={LABEL} htmlFor="language">Language</label>
            <select id="language" className={FIELD} value={form.language} onChange={set("language")}>
              <option value="en">English</option>
              <option value="so">Somali</option>
            </select>
          </div>

          <PhotoField value={form.image} onChange={(v) => setForm((f) => ({ ...f, image: v }))} onMessage={setMessage} />

          <Notice message={message} />

          <button type="submit" disabled={sending || notReady} className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
            <FaPaperPlane /> {sending ? "Posting..." : "Post news"}
          </button>
        </form>
      </div>

      {showEdit && <EditModal passcode={passcode} setPasscode={setPasscode} onVerified={rememberPasscode} onClose={() => setShowEdit(false)} />}
    </div>
  );
};

export default AdminNews;