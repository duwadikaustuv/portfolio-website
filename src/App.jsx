import React, { useEffect, useRef, useState } from "react";
import { ExportFlowSchematic, LatencyComparisonBar } from "./components/WorkVisuals";

const CONTACT_EMAIL = "kaustuv.duwadi@gmail.com";
const CAL_LINK_SLUG = "kaustuv-duwadi-xpd6zv/15min";
const CAL_URL = `https://cal.com/${CAL_LINK_SLUG}`;
const LINKEDIN_URL = "https://linkedin.com/in/kaustuvduwadi";
const GITHUB_URL = "https://github.com/duwadikaustuv";

const SERVICES = [
  {
    num: "01",
    title: "Custom Client Portals & Dashboards",
    description:
      "Fast, clean web apps where your clients can view reports, export files, and manage their work without frozen screens.",
  },
  {
    num: "02",
    title: "Internal Operations Tools",
    description:
      "Replacing messy spreadsheets and manual copy-pasting with simple software built around how your team actually runs.",
  },
  {
    num: "03",
    title: "Practical AI Workflows",
    description:
      "Connecting AI into your existing apps and data so repetitive tasks run reliably in the background instead of breaking silently.",
  },
  {
    num: "04",
    title: "Dependable Agency Overflow",
    description:
      "Plugging directly into your design or marketing agency's workflow to deliver client web apps on time, with clear async communication and clean handoffs.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Quick scoping call (15 min)",
    description:
      "Tell me what you're building or fixing. We align on scope, timeline, and the simplest path forward.",
  },
  {
    num: "02",
    title: "Fixed-scope build or monthly retainer",
    description:
      "Clear milestones, weekly working demos, and async updates across time zones.",
  },
  {
    num: "03",
    title: "Clean handoff & support",
    description:
      "Well-structured code your future team can maintain easily, plus optional ongoing support after launch.",
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const calScriptLoaded = useRef(false);

  useEffect(() => {
    // Official Cal.com element-click embed loader with script-load tracking for graceful fallback
    (function (C, A, L) {
      const p = function (a, ar) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal;
          const ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const script = d.createElement("script");
            script.src = A;
            script.async = true;
            script.onload = () => {
              calScriptLoaded.current = true;
            };
            script.onerror = () => {
              calScriptLoaded.current = false;
            };
            d.head.appendChild(script);
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    window.Cal("init", "15min", { origin: "https://app.cal.com" });
    window.Cal.ns["15min"]("ui", {
      theme: "light",
      cssVarsPerTheme: {
        light: { "cal-brand": "#141413" },
        dark: { "cal-brand": "#141413" },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  const handleCalClick = (e) => {
    // If Cal.com embed script loaded, prevent default tab navigation so the modal opens cleanly.
    // Otherwise let the normal href fallback open Cal.com directly in a new tab.
    if (calScriptLoaded.current && window.Cal?.ns?.["15min"]) {
      e.preventDefault();
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <>
      {/* Subtle 3% tactile paper grain */}
      <svg className="paper-grain" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <filter id="sitePaperGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sitePaperGrain)" />
      </svg>

      {/* Quiet Top Navigation */}
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#top" className="brand-mark">
            Kaustuv Duwadi
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#services" className="nav-link hide-sm">
              Services
            </a>
            <a href="#work" className="nav-link">
              Work
            </a>
            <a href="#process" className="nav-link hide-sm">
              Process
            </a>
            <a href="#contact" className="nav-cta">
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <p className="hero-eyebrow">REMOTE WORLDWIDE &nbsp;·&nbsp; OPEN FOR SELECT CONTRACTS</p>
            <h1 className="hero-title">
              Custom web apps &amp; AI tools for <em>growing businesses.</em>
            </h1>
            <p className="hero-subline">
              I help founders and agencies build fast, reliable software, from idea to launch.
            </p>
            <div className="hero-actions">
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cal-link={CAL_LINK_SLUG}
                data-cal-namespace="15min"
                data-cal-config='{"layout":"month_view","theme":"light"}'
                onClick={handleCalClick}
                className="btn-primary"
              >
                Book a 15-min call
              </a>
              <a href="#work" className="link-secondary">
                See selected work ↓
              </a>
            </div>
          </div>
        </section>

        {/* How I Help */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">How I help</h2>
              <span className="eyebrow">SERVICES</span>
            </div>

            <div className="service-list">
              {SERVICES.map((service) => (
                <div className="service-row" key={service.num}>
                  <span className="row-index">{service.num}</span>
                  <h3 className="service-name">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work & Systems */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Selected work &amp; systems</h2>
              <span className="eyebrow">CASE BREAKDOWNS</span>
            </div>

            <div className="work-list">
              {/* 01 RepoRadar */}
              <article className="work-item">
                <div className="work-head">
                  <span className="row-index">01</span>
                  <div>
                    <h3 className="work-title">Automated Reporting &amp; Export Pipeline</h3>
                    <span className="work-project-name">RepoRadar</span>
                  </div>
                </div>
                <div className="work-body">
                  <div aria-hidden="true" />
                  <div className="work-content">
                    <div className="work-two-col">
                      <div>
                        <p className="work-label">The problem</p>
                        <p className="work-text muted">
                          Custom dashboards often freeze for 30+ seconds and time out when users
                          export heavy PDF reports.
                        </p>
                      </div>
                      <div>
                        <p className="work-label">What I built</p>
                        <p className="work-text">
                          An automated reporting system that responds to the screen immediately,
                          builds heavy PDFs quietly in the background, retries automatically on
                          external data hiccups, and hands the user a secure expiring download link.
                        </p>
                      </div>
                    </div>

                    <div className="work-visual-wrap">
                      <ExportFlowSchematic />
                    </div>

                    <p className="stack-footnote">
                      Next.js &nbsp;·&nbsp; TypeScript &nbsp;·&nbsp; .NET &nbsp;·&nbsp; Redis
                      &nbsp;·&nbsp; Hangfire &nbsp;·&nbsp; MinIO
                    </p>
                  </div>
                </div>
              </article>

              {/* 02 WeatherPulse */}
              <article className="work-item">
                <div className="work-head">
                  <span className="row-index">02</span>
                  <div>
                    <h3 className="work-title">Instant Multi-Source Dashboard Architecture</h3>
                    <span className="work-project-name">WeatherPulse</span>
                  </div>
                </div>
                <div className="work-body">
                  <div aria-hidden="true" />
                  <div className="work-content">
                    <div className="work-two-col">
                      <div>
                        <p className="work-label">The problem</p>
                        <p className="work-text muted">
                          Pulling live data from multiple external services on every click makes
                          dashboards sluggish and runs up third-party API bills.
                        </p>
                      </div>
                      <div>
                        <p className="work-label">What I built</p>
                        <p className="work-text">
                          Parallel data fetching paired with smart caching that cut multi-source
                          load times from over 1.2 seconds down to under 40 milliseconds on repeat
                          views.
                        </p>
                      </div>
                    </div>

                    <div className="work-visual-wrap">
                      <LatencyComparisonBar />
                    </div>

                    <p className="stack-footnote">
                      .NET 10 &nbsp;·&nbsp; ASP.NET Core &nbsp;·&nbsp; PostgreSQL &nbsp;·&nbsp;
                      Redis &nbsp;·&nbsp; Next.js
                    </p>
                  </div>
                </div>
              </article>

              {/* 03 Avatam Labs & ING Skill Academy */}
              <article className="work-item">
                <div className="work-head">
                  <span className="row-index">03</span>
                  <div>
                    <h3 className="work-title">Web App Delivery &amp; Sprint Engineering</h3>
                    <span className="work-project-name">
                      Avatam Labs, ING Skill Academy &amp; Independent Client Work
                    </span>
                  </div>
                </div>
                <div className="work-body">
                  <div aria-hidden="true" />
                  <div className="work-content">
                    <p className="work-text" style={{ maxWidth: "740px" }}>
                      Owned the customer-facing frontend inside a remote sprint team at Avatam Labs,
                      plus 15+ months building full-stack web apps, third-party integrations, and
                      ongoing freelance client builds.
                    </p>
                    <p className="stack-footnote">
                      React &nbsp;·&nbsp; Next.js &nbsp;·&nbsp; TypeScript &nbsp;·&nbsp; Tailwind
                      CSS &nbsp;·&nbsp; PostgreSQL &nbsp;·&nbsp; Python/FastAPI
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* How We Work Together */}
        <section id="process" className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">How we work together</h2>
              <span className="eyebrow">PROCESS</span>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <div className="process-step" key={step.num}>
                  <span className="row-index">{step.num}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Contact / Footer */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-grid">
              <div>
                <h2 className="contact-title">Have a project in mind?</h2>
                <p className="contact-copy">
                  Send a quick note about what you&apos;re building, fixing, or looking to automate.
                  I reply within one business day.
                </p>
              </div>

              <div className="contact-links">
                <div className="contact-row">
                  <span className="contact-row-label">Intro Call</span>
                  <a
                    href={CAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cal-link={CAL_LINK_SLUG}
                    data-cal-namespace="15min"
                    data-cal-config='{"layout":"month_view","theme":"light"}'
                    onClick={handleCalClick}
                    className="contact-row-value"
                  >
                    Book a 15-min call ↗
                  </a>
                </div>

                <div className="contact-row">
                  <span className="contact-row-label">Email</span>
                  <div className="email-actions">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=Project%20inquiry`}
                      className="contact-row-value"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`copy-btn${copied ? " copied" : ""}`}
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="contact-row">
                  <span className="contact-row-label">LinkedIn</span>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row-value"
                  >
                    linkedin.com/in/kaustuvduwadi ↗
                  </a>
                </div>

                <div className="contact-row">
                  <span className="contact-row-label">GitHub</span>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row-value"
                  >
                    github.com/duwadikaustuv ↗
                  </a>
                </div>
              </div>
            </div>

            <footer className="site-footer">
              <span>© 2026 Kaustuv Duwadi &nbsp;·&nbsp; Working remotely from Kathmandu, Nepal</span>
              <span>Available for select contract projects</span>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
