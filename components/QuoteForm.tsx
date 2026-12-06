"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "919582780672";

const SERVICES = [
  "Home Shifting",
  "Office Relocation",
  "Vehicle Transport",
  "Packing Only",
  "Local Shifting",
  "Long Distance",
];

export default function QuoteForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hello Maa Kali Packers and Movers, I need a quote.",
      `Name: ${name}`,
      `Service: ${service}`,
      `Moving from: ${from}`,
      `Moving to: ${to}`,
      date ? `Preferred date: ${date}` : "",
      details ? `Details: ${details}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
        />
      </div>

      <div className="field" role="group" aria-labelledby="service-label">
        <span className="field-label" id="service-label">
          What do you need?
        </span>
        <div className="chips">
          {SERVICES.map((s) => (
            <button
              key={s}
              type="button"
              className={`chip${service === s ? " active" : ""}`}
              aria-pressed={service === s}
              onClick={() => setService(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="from">Moving from</label>
          <input
            id="from"
            required
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="City / area"
          />
        </div>
        <div className="field">
          <label htmlFor="to">Moving to</label>
          <input
            id="to"
            required
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="City / area"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="date">Preferred date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="details">Anything else? (optional)</label>
        <textarea
          id="details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="e.g. 2BHK, 3rd floor, no lift"
        />
      </div>

      <button type="submit" className="btn btn-whatsapp btn-block">
        💬 Send on WhatsApp
      </button>
      <p className="form-note">
        This opens WhatsApp with your details filled in. Prefer to talk? Call{" "}
        <a href="tel:+919582780672">9582780672</a>.
      </p>
    </form>
  );
}
