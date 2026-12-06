import QuoteForm from "@/components/QuoteForm";
import HeroArt from "@/components/HeroArt";
import FooterArt from "@/components/FooterArt";
import RevealOnScroll from "@/components/RevealOnScroll";

const marqueeItems = [
  "Home Shifting",
  "Office Relocation",
  "Vehicle Transport",
  "Packing Services",
  "Local Shifting",
  "Long Distance Moving",
];

const PHONE_DISPLAY = "95827 80672";
const PHONE_TEL = "+919582780672";
const WA_LINK =
  "https://wa.me/919582780672?text=" +
  encodeURIComponent(
    "Hello Maa Kali Packers and Movers, I need a moving quote.",
  );

const services = [
  {
    icon: "🏠",
    title: "Home Shifting",
    text: "Complete household relocation - furniture, appliances, kitchenware and fragile items handled with care.",
  },
  {
    icon: "🏢",
    title: "Office Relocation",
    text: "Plan a smooth shift for desks, files, IT equipment and fittings with minimal downtime.",
  },
  {
    icon: "🚗",
    title: "Vehicle Transport",
    text: "Car and bike transportation to your new city, loaded and secured properly.",
  },
  {
    icon: "📦",
    title: "Packing Services",
    text: "Quality packing material, bubble wrap and cartons so your belongings travel safely.",
  },
  {
    icon: "🚚",
    title: "Local Shifting",
    text: "Quick and affordable moves within your city, with loading and unloading included.",
  },
  {
    icon: "🛣️",
    title: "Long Distance Moving",
    text: "Intercity and interstate moves with careful handling from pickup to delivery.",
  },
];

const steps = [
  {
    icon: "📞",
    title: "Call or message us",
    text: "Tell us what you are moving and where. Call or WhatsApp 9582780672.",
  },
  {
    icon: "🧾",
    title: "Get your quote",
    text: "We discuss your requirements and give you a clear price before work starts.",
  },
  {
    icon: "📦",
    title: "Packing and loading",
    text: "Our team packs, labels and loads everything carefully onto the vehicle.",
  },
  {
    icon: "🏡",
    title: "Delivery and unloading",
    text: "Your goods reach the new place and are unloaded and placed where you want.",
  },
];

const whyItems = [
  {
    icon: "🛡️",
    title: "Careful Handling",
    text: "Fragile and heavy items are packed and moved with proper care.",
  },
  {
    icon: "👷",
    title: "Trained Team",
    text: "A trained crew for packing, loading and unloading.",
  },
  {
    icon: "💰",
    title: "Clear Pricing",
    text: "Discuss and agree on the price before you book.",
  },
  {
    icon: "⏱️",
    title: "On-Time Service",
    text: "Pickup and delivery planned around your schedule.",
  },
  {
    icon: "🗺️",
    title: "Local & Long Distance",
    text: "Moves within your city or across states.",
  },
  {
    icon: "📱",
    title: "Easy Booking",
    text: "Just call or WhatsApp us - no complicated process.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Maa Kali Packers and Movers",
  telephone: PHONE_TEL,
  description:
    "Home shifting, office relocation, vehicle transport and packing services.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">🚚</span>
            <span>
              Maa Kali
              <small>Packers &amp; Movers</small>
            </span>
          </a>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a href="#process">Process</a>
            <a href="#quote">Get Quote</a>
          </nav>
          <a href={`tel:${PHONE_TEL}`} className="btn btn-gold nav-call">
            📞 {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Safe • Reliable • Affordable</p>
              <h1>
                Moving made easy with
                <span> Maa Kali Packers &amp; Movers</span>
              </h1>
              <p className="lead">
                From packing to delivery, we move your home, office and vehicle
                with care. Call us today for a free quote.
              </p>
              <div className="hero-cta">
                <a href={`tel:${PHONE_TEL}`} className="btn btn-gold btn-lg">
                  📞 Call {PHONE_DISPLAY}
                </a>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  💬 WhatsApp Us
                </a>
              </div>
              <ul className="hero-points">
                <li>✔ Home &amp; office shifting</li>
                <li>✔ Packing material included</li>
                <li>✔ Local &amp; long distance</li>
              </ul>
            </div>
            <div className="hero-art">
              <HeroArt />
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[
              ...marqueeItems,
              ...marqueeItems,
              ...marqueeItems,
              ...marqueeItems,
            ].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>

        <section id="services" className="section">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <p className="section-sub">
              Everything you need for a stress-free move, under one roof.
            </p>
            <div className="grid">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className="card reveal"
                  style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                >
                  <div className="icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="section section-dark why-section">
          <div className="container">
            <div className="why-head reveal">
              <span className="kicker light">Why us</span>
              <h2 className="section-title light">
                Why choose Maa Kali Packers &amp; Movers?
              </h2>
              <p className="section-sub light">
                Your belongings are precious. We treat them that way.
              </p>
            </div>
            <div className="why-grid">
              {whyItems.map((w, i) => (
                <article
                  key={w.title}
                  className="why-card reveal"
                  style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                >
                  <span className="why-icon">{w.icon}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </article>
              ))}
            </div>
            <div className="why-cta reveal">
              <p>Ready to move? Talk to us today.</p>
              <a href={`tel:${PHONE_TEL}`} className="btn">
                📞 Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section id="process" className="section process-section">
          <div className="container">
            <div className="center-head reveal">
              <span className="kicker">Simple process</span>
              <h2 className="section-title">How It Works</h2>
              <p className="section-sub">
                Four simple steps from call to delivery.
              </p>
            </div>
            <div className="timeline">
              <span className="timeline-dot" aria-hidden="true" />
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="tl-step reveal"
                  style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}
                >
                  <div className="tl-badge">
                    {s.icon}
                    <b className="tl-n">{i + 1}</b>
                  </div>
                  <div className="tl-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="container quote-wrap">
            <div className="quote-card reveal">
              <span className="kicker light">Free quote</span>
              <h2>
                Get a Free Quote <span>for your move</span>
              </h2>
              <p className="quote-lead">
                Share your moving details and we will reply with a clear price.
              </p>
              <a href={`tel:${PHONE_TEL}`} className="contact-row">
                <span className="ci">📞</span>
                <span>
                  <small>Call us</small>
                  <strong>{PHONE_DISPLAY}</strong>
                </span>
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="ci wa">💬</span>
                <span>
                  <small>WhatsApp</small>
                  <strong>Chat with us</strong>
                </span>
              </a>
              <p className="next-title">What happens next</p>
              <ul className="next-steps">
                <li>
                  <b>1</b> Send your details on WhatsApp
                </li>
                <li>
                  <b>2</b> We reply with a clear price
                </li>
                <li>
                  <b>3</b> Confirm your date and we pack
                </li>
              </ul>
            </div>
            <div className="quote-form-wrap reveal">
              <h3 className="form-title">Tell us about your move</h3>
              <p className="form-sub">It only takes a minute.</p>
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-cta">
          <div className="container footer-cta-inner reveal">
            <div>
              <h2>Planning a move?</h2>
              <p>Call or WhatsApp us today for a free quote.</p>
            </div>
            <div className="footer-cta-btns">
              <a href={`tel:${PHONE_TEL}`} className="btn btn-gold btn-lg">
                📞 {PHONE_DISPLAY}
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="footer-road" aria-hidden="true">
          <span className="footer-truck">
            <svg viewBox="96 230 356 160" className="footer-truck-svg">
              <FooterArt />
            </svg>
          </span>
        </div>

        <div className="container footer-grid">
          <div className="footer-col footer-about reveal">
            <a href="#top" className="brand">
              <span className="brand-mark">🚚</span>
              <span>
                Maa Kali
                <small>Packers &amp; Movers</small>
              </span>
            </a>
            <p>
              Safe, reliable and affordable moving for your home, office and
              vehicle.
            </p>
          </div>

          <div
            className="footer-col reveal"
            style={{ "--d": "0.08s" } as React.CSSProperties}
          >
            <h4>Quick Links</h4>
            <ul>
              {[
                ["Home", "#top"],
                ["Services", "#services"],
                ["Why Us", "#why"],
                ["How It Works", "#process"],
                ["Get a Quote", "#quote"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="footer-col reveal"
            style={{ "--d": "0.16s" } as React.CSSProperties}
          >
            <h4>Our Services</h4>
            <ul>
              {marqueeItems.map((item) => (
                <li key={item}>
                  <a href="#services">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="footer-col reveal"
            style={{ "--d": "0.24s" } as React.CSSProperties}
          >
            <h4>Contact Us</h4>
            <a href={`tel:${PHONE_TEL}`} className="fc">
              <span className="ci">📞</span>
              <span>
                <small>Call</small>
                <strong>{PHONE_DISPLAY}</strong>
              </span>
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="fc"
            >
              <span className="ci wa">💬</span>
              <span>
                <small>WhatsApp</small>
                <strong>Chat with us</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>
              © {new Date().getFullYear()} Maa Kali Packers &amp; Movers. All
              rights reserved.
            </p>
            <a href="#top" className="to-top">
              ↑ Back to top
            </a>
          </div>
        </div>
      </footer>

      <RevealOnScroll />

      <div className="float-bar">
        <a
          href={`tel:${PHONE_TEL}`}
          className="float-btn call"
          aria-label="Call now"
        >
          📞 Call
        </a>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn wa"
          aria-label="Chat on WhatsApp"
        >
          💬 WhatsApp
        </a>
      </div>
    </>
  );
}
