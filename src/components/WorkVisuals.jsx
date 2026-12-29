import React from "react";

export function ExportFlowSchematic() {
  return (
    <>
      {/* Desktop & Tablet Inline Monochrome Schematic */}
      <svg
        className="flow-desktop"
        viewBox="0 0 920 340"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Automated export pipeline: Customer clicks Export, Screen stays fast, Report builds in background, Auto-retries on hiccups, Secure download ready"
      >
        <defs>
          <marker
            id="arrowDark"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#141413" />
          </marker>
          <marker
            id="arrowAccent"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C84B31" />
          </marker>
        </defs>

        {/* Row 1 */}
        <rect x="2" y="16" width="248" height="96" fill="none" stroke="#141413" strokeWidth="1.5" />
        <text x="20" y="54" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" fill="#141413">
          Customer clicks Export
        </text>
        <text x="20" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#6B655D">
          Starts report request
        </text>

        <line x1="250" y1="64" x2="334" y2="64" stroke="#141413" strokeWidth="1.5" markerEnd="url(#arrowDark)" />

        <rect x="338" y="16" width="244" height="96" fill="none" stroke="#C84B31" strokeWidth="2" />
        <text x="356" y="54" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" fill="#C84B31">
          Screen stays fast
        </text>
        <text x="356" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#6B655D">
          Instant response
        </text>

        <line x1="582" y1="64" x2="666" y2="64" stroke="#141413" strokeWidth="1.5" markerEnd="url(#arrowDark)" />

        <rect x="670" y="16" width="248" height="96" fill="none" stroke="#141413" strokeWidth="1.5" />
        <text x="688" y="54" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" fill="#141413">
          Report builds quietly
        </text>
        <text x="688" y="84" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#6B655D">
          Runs in background
        </text>

        {/* Vertical Step */}
        <line x1="794" y1="112" x2="794" y2="212" stroke="#141413" strokeWidth="1.5" markerEnd="url(#arrowDark)" />
        <text x="776" y="168" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#6B655D">
          NO WAITING ON SCREEN
        </text>

        {/* Row 2 (Right to Left) */}
        <rect x="506" y="216" width="412" height="104" fill="none" stroke="#141413" strokeWidth="1.5" />
        <text x="526" y="258" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" fill="#141413">
          Auto-retries on hiccups
        </text>
        <text x="526" y="290" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fill="#6B655D">
          If a data source slows down, it retries quietly.
        </text>

        <line x1="506" y1="268" x2="418" y2="268" stroke="#C84B31" strokeWidth="1.75" markerEnd="url(#arrowAccent)" />

        <rect x="2" y="216" width="412" height="104" fill="none" stroke="#141413" strokeWidth="1.5" />
        <text x="22" y="258" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" fill="#141413">
          Secure download ready
        </text>
        <text x="22" y="290" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fill="#6B655D">
          Expiring link delivered cleanly to the user.
        </text>
      </svg>

      {/* Mobile Vertical Stack (Zero Horizontal Overflow) */}
      <div className="flow-mobile" aria-label="Automated export pipeline steps">
        <div className="flow-mobile-node">
          <div className="flow-mobile-title">1. Customer clicks Export</div>
          <div className="flow-mobile-sub">Starts report request</div>
        </div>
        <div className="flow-mobile-arrow">↓</div>
        <div className="flow-mobile-node accent">
          <div className="flow-mobile-title">2. Screen stays fast</div>
          <div className="flow-mobile-sub">Instant response</div>
        </div>
        <div className="flow-mobile-arrow">↓</div>
        <div className="flow-mobile-node">
          <div className="flow-mobile-title">3. Report builds in background</div>
          <div className="flow-mobile-sub">No frozen loading spinner</div>
        </div>
        <div className="flow-mobile-arrow">↓</div>
        <div className="flow-mobile-node">
          <div className="flow-mobile-title">4. Auto-retries on hiccups</div>
          <div className="flow-mobile-sub">Temporary data slowdowns recover automatically</div>
        </div>
        <div className="flow-mobile-arrow">↓</div>
        <div className="flow-mobile-node">
          <div className="flow-mobile-title">5. Secure download ready</div>
          <div className="flow-mobile-sub">Expiring link delivered cleanly</div>
        </div>
      </div>
    </>
  );
}

export function LatencyComparisonBar() {
  return (
    <div className="latency-compare" role="img" aria-label="Latency comparison: 1.2s+ wait vs under 40ms instant response">
      <div className="latency-row">
        <div className="latency-meta">
          <span>Fetching live data from multiple services on every click</span>
          <span className="latency-val">1.2s+ wait</span>
        </div>
        <div className="latency-track">
          <div className="latency-fill-slow" />
        </div>
      </div>

      <div className="latency-row">
        <div className="latency-meta">
          <span>Parallel fetching + smart caching on repeat views</span>
          <span className="latency-val accent">Instant (&lt;40ms)</span>
        </div>
        <div className="latency-track">
          <div className="latency-fill-fast" />
        </div>
      </div>
    </div>
  );
}
