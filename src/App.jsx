import React, { useState } from "react";
import { Phone, Mail, MapPin, Menu, X, Star, CheckCircle2 } from "lucide-react";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=Work+Sans:wght@400;500;600&display=swap');";

const services = [
  {
    tag: "PATIO",
    dim: "avg. 20–40 m²",
    title: "Patios",
    copy:
      "Natural stone, porcelain or block paving patios laid to fall correctly and drain properly — built to handle a Glasgow winter without lifting or cracking.",
  },
  {
    tag: "FENCE",
    dim: "avg. 1.2–1.8 m high",
    title: "Fencing",
    copy:
      "Closeboard, panel and picket fencing set in concrete, not just soil. We square every post before it goes in, so the line stays straight for years.",
  },
  {
    tag: "DRIVEWAY",
    dim: "avg. 30–60 m²",
    title: "Driveways",
    copy:
      "Block paved and resin-bound driveways with proper sub-base preparation — the part you don't see is the part that stops it sinking.",
  },
  {
    tag: "LANDSCAPING",
    dim: "custom designs",
    title: "All Landscaping Work",
    copy:
      "From garden transformations to hardscaping projects, we undertake all types of landscaping work with meticulous attention to detail and professional craftsmanship.",
  },
];

const testimonials = [
  {
    quote:
      "Turned up when they said they would, finished when they said they would. Our patio's been through two winters now and hasn't moved an inch.",
    name: "L. Anderson",
    area: "Netherlee",
  },
  {
    quote:
      "Got quotes from four companies for the driveway. FH weren't the cheapest but you could tell from the first visit they actually knew what they were doing.",
    name: "R. Boyle",
    area: "Clarkston",
  },
  {
    quote:
      "New fence after storm damage — sorted within the week and it looks better than the original. Tidy work, tidied up after themselves too.",
    name: "S. Mackay",
    area: "Newlands",
  },
];

const trustPoints = [
  "Years of hands-on experience",
  "Fully insured tradesmen",
  "Free, no-obligation quotes",
  "Based in the Southside of Glasgow",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", service: "Patio", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.contact) return;
    setSubmitted(true);
  };

  return (
    <div style={{ background: "var(--stone)", color: "var(--ink)", fontFamily: "var(--body)" }}>
      <style>{`
        ${FONT_IMPORT}
        :root {
          --ink: #21262B;
          --stone: #ECE7DD;
          --stone-deep: #CFC6B4;
          --moss: #445F43;
          --rust: #A3532A;
          --white: #FAF8F4;
          --display: 'Big Shoulders Display', sans-serif;
          --body: 'Work Sans', sans-serif;
        }
        * { box-sizing: border-box; }
        .disp { font-family: var(--display); text-transform: uppercase; letter-spacing: 0.01em; }
        .btn {
          font-family: var(--body);
          font-weight: 600;
          border-radius: 2px;
          padding: 0.85rem 1.6rem;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          border: none;
        }
        .btn:hover { transform: translateY(-2px); }
        .btn:focus-visible { outline: 3px solid var(--moss); outline-offset: 2px; }
        .btn-rust { background: var(--rust); color: var(--white); }
        .btn-outline { background: transparent; color: var(--ink); border: 1.5px solid var(--ink); }
        a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
          outline: 3px solid var(--moss); outline-offset: 2px;
        }
        .chip {
          font-family: var(--body);
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid var(--ink);
          border-radius: 999px;
          padding: 0.35rem 0.9rem;
          white-space: nowrap;
        }
        .card {
          background: var(--white);
          border: 1px solid var(--stone-deep);
        }
        .dim-label {
          font-family: var(--body);
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          fill: var(--ink);
          opacity: 0.65;
        }
        .field {
          width: 100%;
          font-family: var(--body);
          padding: 0.75rem 0.9rem;
          border: 1.5px solid var(--stone-deep);
          background: var(--white);
          color: var(--ink);
          border-radius: 2px;
        }
        .field:focus { border-color: var(--moss); outline: none; }
        @media (prefers-reduced-motion: reduce) {
          .btn { transition: none; }
        }
      `}</style>

      {/* HEADER */}
      <header style={{ background: "var(--ink)", color: "var(--white)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 1.25rem" }}
             className="flex items-center justify-between" >
          <div style={{ padding: "0.9rem 0" }} className="disp text-xl md:text-2xl">
            FH Contracts Scotland Ltd
          </div>
          <nav className="hidden md:flex items-center gap-8" style={{ fontFamily: "var(--body)", fontSize: "0.95rem" }}>
            <a href="#services" style={{ color: "var(--white)" }}>Services</a>
            <a href="#about" style={{ color: "var(--white)" }}>About</a>
            <a href="#testimonials" style={{ color: "var(--white)" }}>Testimonials</a>
            <a href="#contact" className="btn btn-rust">Get a quote</a>
          </nav>
          <button
            className="md:hidden"
            style={{ color: "var(--white)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 px-5 pb-5" style={{ fontFamily: "var(--body)" }}>
            <a href="#services" style={{ color: "var(--white)" }} onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" style={{ color: "var(--white)" }} onClick={() => setMenuOpen(false)}>About</a>
            <a href="#testimonials" style={{ color: "var(--white)" }} onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#contact" className="btn btn-rust text-center" onClick={() => setMenuOpen(false)}>Get a quote</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "3.5rem 1.25rem 3rem" }}
               className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="chip" style={{ marginBottom: "1.25rem", display: "inline-block" }}>
            Southside of Glasgow · Patios · Fencing · Driveways
          </p>
          <h1 className="disp" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 0.98, fontWeight: 800 }}>
            Built to the plan.<br />Built to last.
          </h1>
          <p style={{ marginTop: "1.4rem", fontSize: "1.05rem", maxWidth: 440, lineHeight: 1.6 }}>
            FH Contracts Scotland Limited lays patios, fences and driveways
            across the Southside of Glasgow — with the experience to get the
            groundwork right, and the prices to make it worth doing properly.
          </p>
          <div className="flex flex-wrap gap-3" style={{ marginTop: "2rem" }}>
            <a href="#contact" className="btn btn-rust">Get a free quote</a>
            <a href="#services" className="btn btn-outline">See our work</a>
          </div>
        </div>

        {/* Detailed landscape illustration */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <svg viewBox="0 0 420 340" width="100%" height="auto" role="img" aria-label="Detailed landscape design showing patio, fencing, driveway and garden elements">
            <defs>
              <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor: '#E8F0F5', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#D4E8F0', stopOpacity: 1}} />
              </linearGradient>
              <linearGradient id="grassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor: '#7CB342', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#558B2F', stopOpacity: 1}} />
              </linearGradient>
            </defs>
            
            {/* Sky */}
            <rect x="0" y="0" width="420" height="140" fill="url(#skyGrad)" />
            
            {/* Grass area */}
            <rect x="0" y="140" width="420" height="200" fill="url(#grassGrad)" />
            
            {/* Decorative trees/shrubs in background */}
            <circle cx="50" cy="120" r="30" fill="#4A7C2C" opacity="0.7" />
            <circle cx="35" cy="135" r="25" fill="#5A8C3C" opacity="0.7" />
            <circle cx="370" cy="110" r="35" fill="#4A7C2C" opacity="0.6" />
            <circle cx="390" cy="130" r="28" fill="#5A8C3C" opacity="0.7" />
            
            {/* Driveway - detailed block paving */}
            <rect x="20" y="220" width="160" height="100" fill="#9E8B7E" stroke="var(--ink)" strokeWidth="1.5" />
            {(() => {
              const blocks = [];
              for (let row = 0; row < 5; row++) {
                for (let col = 0; col < 8; col++) {
                  blocks.push(
                    <rect key={`block-${row}-${col}`} x={22 + col * 20} y={222 + row * 19} width="18" height="17" fill="none" stroke="var(--stone-deep)" strokeWidth="0.8" opacity="0.5" />
                  );
                }
              }
              return blocks;
            })()}
            <text x="30" y="325" className="dim-label">DRIVEWAY — 6.0m x 3.5m</text>

            {/* Patio - detailed paving pattern */}
            <rect x="220" y="60" width="150" height="120" fill="#C9B8A8" stroke="var(--moss)" strokeWidth="2" />
            {(() => {
              const paving = [];
              for (let i = 0; i < 5; i++) {
                for (let j = 0; j < 4; j++) {
                  paving.push(
                    <rect key={`pave-${i}-${j}`} x={222 + j * 30} y={62 + i * 30} width="28" height="28" fill="none" stroke="var(--moss)" strokeWidth="1" opacity="0.6" />
                  );
                }
              }
              return paving;
            })()}
            <text x="228" y="52" className="dim-label">PATIO — 5.0m x 4.0m</text>

            {/* Fence line - detailed posts and boards */}
            {(() => {
              const fence = [];
              for (let i = 0; i <= 6; i++) {
                // Fence posts
                fence.push(
                  <rect key={`post-${i}`} x={18 + i * 30} y="28" width="4" height="28" fill="#8B7355" stroke="var(--rust)" strokeWidth="1" />
                );
                // Fence boards
                if (i < 6) {
                  fence.push(
                    <line key={`board-${i}`} x1={26 + i * 30} y1="35" x2={38 + i * 30} y2="35" stroke="#A3532A" strokeWidth="2" />
                  );
                  fence.push(
                    <line key={`board2-${i}`} x1={26 + i * 30} y1="42" x2={38 + i * 30} y2="42" stroke="#A3532A" strokeWidth="2" />
                  );
                  fence.push(
                    <line key={`board3-${i}`} x1={26 + i * 30} y1="49" x2={38 + i * 30} y2="49" stroke="#A3532A" strokeWidth="2" />
                  );
                }
              }
              return fence;
            })()}
            <text x="20" y="22" className="dim-label">FENCE LINE — 12.0m</text>

            {/* Decorative plants on patio edge */}
            <circle cx="210" cy="90" r="8" fill="#6B8E23" opacity="0.8" />
            <circle cx="195" cy="95" r="6" fill="#7BA428" opacity="0.8" />
            <circle cx="385" cy="85" r="7" fill="#6B8E23" opacity="0.8" />
            
            {/* Dimension lines */}
            <line x1="20" y1="330" x2="180" y2="330" stroke="var(--ink)" strokeWidth="1" opacity="0.5" />
            <line x1="20" y1="325" x2="20" y2="335" stroke="var(--ink)" strokeWidth="1" opacity="0.5" />
            <line x1="180" y1="325" x2="180" y2="335" stroke="var(--ink)" strokeWidth="1" opacity="0.5" />

            {/* North arrow */}
            <g transform="translate(370, 300)">
              <line x1="0" y1="0" x2="0" y2="-22" stroke="var(--ink)" strokeWidth="1.5" />
              <polygon points="0,-26 -4,-18 4,-18" fill="var(--ink)" />
              <text x="-4" y="14" className="dim-label" style={{fontSize: '11px'}}>N</text>
            </g>
          </svg>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: "var(--stone-deep)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "1.5rem 1.25rem" }}
             className="flex flex-wrap gap-3 justify-center md:justify-start">
          {trustPoints.map((t) => (
            <span key={t} className="chip" style={{ background: "var(--white)" }}>
              <CheckCircle2 size={14} style={{ display: "inline", marginRight: 6, verticalAlign: -2, color: "var(--moss)" }} />
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ maxWidth: 1180, margin: "0 auto", padding: "4rem 1.25rem" }}>
        <h2 className="disp" style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>What we build</h2>
        <p style={{ maxWidth: 600, marginBottom: "2.5rem", lineHeight: 1.6 }}>
          FH Contracts Scotland LTD undertake a range of landscaping services. From a simple patio to garden renovations our team to pride in providing the highest quality of work.
        </p>
        <div className="grid md:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="card" style={{ padding: "1.75rem" }}>
              <div className="flex items-center justify-between" style={{ marginBottom: "1rem" }}>
                <span className="chip" style={{ borderColor: "var(--rust)", color: "var(--rust)" }}>{s.tag}</span>
                <span style={{ fontSize: "0.75rem", opacity: 0.55 }}>{s.dim}</span>
              </div>
              <h3 className="disp" style={{ fontSize: "1.5rem", marginBottom: "0.6rem" }}>{s.title}</h3>
              <p style={{ lineHeight: 1.6, fontSize: "0.95rem" }}>{s.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: "var(--ink)", color: "var(--white)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "4rem 1.25rem" }}
             className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="disp" style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>
              Local tradesmen, straight answers
            </h2>
            <p style={{ lineHeight: 1.7, opacity: 0.9 }}>
              FH Contracts Scotland Limited works across the Southside of
              Glasgow, building patios, fencing and driveways for homes in
              the area. Years of experience on the tools means we can tell
              you honestly what a job needs and what it'll cost — no
              inflated quotes, no cut corners.
            </p>
            <p style={{ lineHeight: 1.7, opacity: 0.9, marginTop: "1rem" }}>
              We price competitively because we run efficiently, not
              because we skimp on materials. Every quote is free and comes
              with a clear breakdown of the work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Years", "of experience"],
              ["Southside", "of Glasgow"],
              ["Free", "no-obligation quotes"],
              ["Top class", "workmanship"],
            ].map(([big, small]) => (
              <div key={big} style={{ borderLeft: "3px solid var(--rust)", paddingLeft: "0.9rem" }}>
                <div className="disp" style={{ fontSize: "1.5rem" }}>{big}</div>
                <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>{small}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ maxWidth: 1180, margin: "0 auto", padding: "4rem 1.25rem" }}>
        <h2 className="disp" style={{ fontSize: "2.2rem", marginBottom: "2.5rem" }}>What customers say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card" style={{ padding: "1.75rem" }}>
              <div style={{ marginBottom: "0.9rem" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="var(--rust)" color="var(--rust)" style={{ display: "inline", marginRight: 2 }} />
                ))}
              </div>
              <p style={{ lineHeight: 1.6, fontSize: "0.95rem", marginBottom: "1.1rem" }}>&ldquo;{t.quote}&rdquo;</p>
              <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{t.name} <span style={{ fontWeight: 400, opacity: 0.6 }}>— {t.area}</span></p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "0.8rem", opacity: 0.55, marginTop: "1.5rem" }}>
          Placeholder reviews — swap in real customer quotes once you have them.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "var(--stone-deep)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "4rem 1.25rem" }}
             className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="disp" style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>Get a free quote</h2>
            <p style={{ lineHeight: 1.6, marginBottom: "2rem", maxWidth: 420 }}>
              Tell us a bit about the job and we'll get back to you with a
              straight, no-obligation quote.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Phone size={18} color="var(--rust)" />
                <span>Call us to discuss your job</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} color="var(--rust)" />
                <span>Or email your details and photos</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} color="var(--rust)" />
                <span>Covering the Southside of Glasgow</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: "1.75rem" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <CheckCircle2 size={36} color="var(--moss)" style={{ margin: "0 auto 1rem" }} />
                <p className="disp" style={{ fontSize: "1.3rem" }}>Thanks, {form.name.split(" ")[0]}</p>
                <p style={{ marginTop: "0.5rem", opacity: 0.8 }}>We'll be in touch about your {form.service.toLowerCase()} job shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div>
                  <label htmlFor="name" style={{ fontSize: "0.85rem", fontWeight: 600 }}>Name</label>
                  <input id="name" className="field" style={{ marginTop: 4 }} value={form.name} onChange={handleChange("name")} required />
                </div>
                <div>
                  <label htmlFor="contact" style={{ fontSize: "0.85rem", fontWeight: 600 }}>Phone or email</label>
                  <input id="contact" className="field" style={{ marginTop: 4 }} value={form.contact} onChange={handleChange("contact")} required />
                </div>
                <div>
                  <label htmlFor="service" style={{ fontSize: "0.85rem", fontWeight: 600 }}>What do you need?</label>
                  <select id="service" className="field" style={{ marginTop: 4 }} value={form.service} onChange={handleChange("service")}>
                    <option>Patio</option>
                    <option>Fencing</option>
                    <option>Driveway</option>
                    <option>All Landscaping Work</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" style={{ fontSize: "0.85rem", fontWeight: 600 }}>Job details</label>
                  <textarea id="message" className="field" style={{ marginTop: 4, minHeight: 90 }} value={form.message} onChange={handleChange("message")} />
                </div>
                <button type="submit" className="btn btn-rust" style={{ marginTop: "0.5rem" }}>Send enquiry</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--ink)", color: "var(--white)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "2rem 1.25rem" }}
             className="flex flex-wrap items-center justify-between gap-4">
          <div className="disp" style={{ fontSize: "1.1rem" }}>FH CONTRACTS SCOTLAND LTD</div>
          <div style={{ fontSize: "0.8rem", opacity: 0.65 }}>
            Patios · Fencing · Driveways — Southside of Glasgow
          </div>
        </div>
      </footer>
    </div>
  );
}
