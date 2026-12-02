import React, { useEffect, useState } from "react";
import { FaTimes, FaPaperPlane, FaCheckCircle, FaMusic } from "react-icons/fa";
import { NEWS_POST_URL } from "../adminConfig";

const FIELD =
  "w-full rounded-2xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const LABEL = "block text-sm font-semibold text-dark mb-1.5";

const empty = {
  name: "",
  phone: "",
  location: "",
  song: "",
  artist: "",
  message: "",
  when: "anytime",
};

const RequestSongModal = ({ open, onClose }) => {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  // Lock page scroll + close on Esc while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  
const submit = async (e) => {
  e.preventDefault();

  if (
    !form.name.trim() ||
    !form.phone.trim() ||
    !form.location.trim() ||
    !form.song.trim()
  ) {
    setError("Please fill in your name, phone, location and the song title.");
    return;
  }

  setSending(true);
  setError("");

  const whatsappMessage = `
KULMIYE FM - SONG REQUEST

Name: ${form.name}
Phone: ${form.phone}
Location: ${form.location}

Song: ${form.song}
Artist: ${form.artist || "Not specified"}

Dedication: ${form.message || "None"}
When: ${form.when}
  `.trim();

  const whatsappURL = `https://wa.me/254741848348?text=${encodeURIComponent(whatsappMessage)}`;

  // Open WhatsApp from the listener's device
  window.open(whatsappURL, "_blank");

  try {
    const res = await fetch(NEWS_POST_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "request", ...form }),
    });

    const data = await res.json();

    if (!data.ok) throw new Error(data.error || "Could not save request.");

    setDone(true);
    setForm(empty);
  } catch (err) {
    setError(err.message || "Could not save request. Please try again.");
  } finally {
    setSending(false);
  }
};


  const close = () => {
    onClose();
    setTimeout(() => {
      setDone(false);
      setError("");
    }, 250);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-dark/40 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Request a song or shoutout"
        className="bg-white w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-dark">
            {done ? "Request saved" : "Request a song / shoutout"}
          </h2>
          <button
            onClick={close}
            aria-label="Close"
            className="w-9 h-9 grid place-items-center rounded-full text-ink/60 hover:bg-mist"
          >
            <FaTimes />
          </button>
        </div>

        {done ? (
          <div className="text-center py-4">
            <span className="mx-auto mb-3 w-14 h-14 rounded-full bg-mist text-primary grid place-items-center text-2xl">
              <FaCheckCircle />
            </span>
            <p className="font-display font-bold text-dark text-lg mb-1">Thank you!</p>
            <p className="text-ink/70 max-w-sm mx-auto mb-5">
              Your request has been saved! WhatsApp has opened with your message.
               Press Send there to deliver it to Kulmiye FM.
            </p>
            <button
              onClick={close}
              className="bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-light transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-ink/70 flex items-start gap-2">
              <FaMusic className="text-primary mt-0.5 shrink-0" />
              Send us a song request or a shoutout. Our studio will try to play it on air.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL} htmlFor="rq-name">Your name *</label>
                <input
                  id="rq-name"
                  className={FIELD}
                  value={form.name}
                  onChange={set("name")}
                  maxLength={60}
                  required
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="rq-phone">Phone number *</label>
                <input
                  id="rq-phone"
                  type="tel"
                  className={FIELD}
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="+254 7xx xxx xxx"
                  required
                />
              </div>
            </div>

            <div>
              <label className={LABEL} htmlFor="rq-loc">Location *</label>
              <input
                id="rq-loc"
                className={FIELD}
                value={form.location}
                onChange={set("location")}
                placeholder="Garissa, Wajir, Nairobi, diaspora…"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL} htmlFor="rq-song">Song title *</label>
                <input
                  id="rq-song"
                  className={FIELD}
                  value={form.song}
                  onChange={set("song")}
                  maxLength={80}
                  required
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="rq-artist">Artist (optional)</label>
                <input
                  id="rq-artist"
                  className={FIELD}
                  value={form.artist}
                  onChange={set("artist")}
                  maxLength={80}
                />
              </div>
            </div>

            <div>
              <label className={LABEL} htmlFor="rq-msg">Dedication / shoutout (optional)</label>
              <textarea
                id="rq-msg"
                rows={3}
                className={`${FIELD} resize-none`}
                value={form.message}
                onChange={set("message")}
                maxLength={300}
                placeholder="Who is it for? Any special message?"
              />
            </div>

            <div>
              <label className={LABEL} htmlFor="rq-when">When?</label>
              <select id="rq-when" className={FIELD} value={form.when} onChange={set("when")}>
                <option value="anytime">Any time</option>
                <option value="now">Play it now if possible</option>
                <option value="next">Next music show</option>
                <option value="evening">Evening programme</option>
              </select>
            </div>

            {error && (
              <div role="alert" className="rounded-2xl bg-red-50 text-red-700 p-3 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary-light transition-colors disabled:opacity-60"
            >
              <FaPaperPlane /> {sending ? "Sending..." : "Send request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequestSongModal;