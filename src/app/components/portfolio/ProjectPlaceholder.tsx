export type PlaceholderScene =
  | 'spatialsense'
  | 'rag'
  | 'agents'
  | 'anomaly'
  | 'skilldrift'
  | 'flight'
  | 'embedded'
  | 'cubesat';

interface ProjectPlaceholderProps {
  scene: PlaceholderScene;
}

/**
 * Domain-specific animated SVG visuals for projects without a static demo screenshot.
 * Uses GPU-composited transforms/stroke animations and honors prefers-reduced-motion via CSS.
 */
export function ProjectPlaceholder({ scene }: ProjectPlaceholderProps) {
  if (scene === 'spatialsense') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        <defs>
          <linearGradient id="ss-grid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ac)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--ac)" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        {/* Perspective tabletop grid */}
        <path d="M24 166 L96 102 L304 102 L376 166 Z" fill="url(#ss-grid)" stroke="var(--ac)" strokeOpacity="0.35" strokeWidth="1.2" />
        <g stroke="var(--ac)" strokeOpacity="0.24" strokeWidth="1">
          <line x1="60" y1="134" x2="340" y2="134" />
          <line x1="136" y1="102" x2="108" y2="166" />
          <line x1="200" y1="102" x2="200" y2="166" />
          <line x1="264" y1="102" x2="292" y2="166" />
        </g>
        {/* RGB-D camera frustum rays */}
        <g stroke="var(--cy)" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="4 4" className="pa-dash">
          <line x1="88" y1="36" x2="178" y2="112" />
          <line x1="88" y1="36" x2="226" y2="112" />
          <line x1="88" y1="36" x2="202" y2="148" />
        </g>
        <rect x="64" y="24" width="48" height="22" rx="3" fill="#0b1422" stroke="var(--cy)" strokeWidth="1.5" />
        <circle cx="78" cy="35" r="4" fill="var(--cy)" className="pa-pulse" />
        <text x="87" y="38.5" fill="var(--cyl)" fontSize="8.5" fontFamily="monospace">RGB-D</text>
        {/* Target object + Grounding DINO 3D bbox */}
        <g className="pa-float">
          <rect x="182" y="106" width="38" height="34" fill="rgba(0,255,212,0.08)" stroke="var(--te)" strokeWidth="1.6" strokeDasharray="5 3" />
          <polygon points="193,128 209,128 214,121 198,121" fill="var(--am)" />
          <rect x="193" y="128" width="16" height="10" fill="#d99b00" />
          <rect x="182" y="92" width="66" height="13" fill="var(--te)" />
          <text x="186" y="101.5" fill="#050810" fontSize="8.5" fontWeight="700" fontFamily="monospace">1.44cm ERR</text>
        </g>
        {/* 5-DOF IK trajectory arc */}
        <path d="M298 144 Q276 62 204 114" fill="none" stroke="var(--or)" strokeWidth="2" strokeDasharray="5 4" className="pa-dash" />
        <circle cx="298" cy="144" r="7" fill="#121826" stroke="var(--or)" strokeWidth="2" />
        <circle cx="204" cy="114" r="4" fill="var(--or)" className="pa-pulse" />
        <text x="274" y="60" fill="var(--orl)" fontSize="8.5" fontFamily="monospace">5-DOF IK · 96.4%</text>
      </svg>
    );
  }

  if (scene === 'rag') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        {/* Flowing pipeline links */}
        <g stroke="var(--ac)" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="5 4" className="pa-dash" fill="none">
          <path d="M98 96 L156 64" />
          <path d="M98 96 L156 128" />
          <path d="M236 64 L286 96" />
          <path d="M236 128 L286 96" />
        </g>
        {/* Document + OCR scan bar */}
        <rect x="34" y="58" width="64" height="76" rx="4" fill="#0d1320" stroke="var(--ac)" strokeWidth="1.6" />
        <g stroke="rgba(255,255,255,0.28)" strokeWidth="2">
          <line x1="44" y1="74" x2="86" y2="74" />
          <line x1="44" y1="86" x2="80" y2="86" />
          <line x1="44" y1="98" x2="88" y2="98" />
          <line x1="44" y1="110" x2="72" y2="110" />
        </g>
        <rect x="36" y="64" width="60" height="8" fill="var(--ac)" opacity="0.38" className="pa-scan-y" />
        <text x="51" y="127" fill="var(--acl)" fontSize="8.5" fontFamily="monospace">OCR</text>
        {/* Hybrid retrieval nodes */}
        <rect x="156" y="46" width="80" height="36" rx="4" fill="#0d1320" stroke="var(--cy)" strokeWidth="1.5" />
        <text x="196" y="67" textAnchor="middle" fill="var(--cyl)" fontSize="9.5" fontFamily="monospace">FAISS</text>
        <rect x="156" y="110" width="80" height="36" rx="4" fill="#0d1320" stroke="var(--am)" strokeWidth="1.5" />
        <text x="196" y="131" textAnchor="middle" fill="var(--aml)" fontSize="9.5" fontFamily="monospace">BM25</text>
        {/* Local Ollama LLM */}
        <rect x="286" y="68" width="82" height="56" rx="5" fill="#101828" stroke="var(--te)" strokeWidth="1.8" />
        <circle cx="300" cy="84" r="3.5" fill="var(--te)" className="pa-pulse" />
        <text x="331" y="87" textAnchor="middle" fill="var(--tel)" fontSize="9" fontFamily="monospace">OLLAMA</text>
        <text x="327" y="106" textAnchor="middle" fill="rgba(232,240,255,0.75)" fontSize="8" fontFamily="monospace">LOCAL LLM</text>
        <text x="327" y="118" textAnchor="middle" fill="var(--te)" fontSize="8" fontFamily="monospace">&lt;1.5s</text>
      </svg>
    );
  }

  if (scene === 'agents') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        {/* Rotating decision ring */}
        <circle cx="200" cy="96" r="56" fill="none" stroke="var(--ac)" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="6 6" className="pa-spin" style={{ transformOrigin: '200px 96px' }} />
        {/* Links to worker recovery nodes */}
        <g stroke="var(--ac)" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" className="pa-dash">
          <line x1="200" y1="96" x2="96" y2="56" />
          <line x1="200" y1="96" x2="304" y2="56" />
          <line x1="200" y1="96" x2="96" y2="136" />
          <line x1="200" y1="96" x2="304" y2="136" />
        </g>
        {[
          { x: 56, y: 42, label: 'RETRY', c: 'var(--te)' },
          { x: 264, y: 42, label: 'ROUTE', c: 'var(--cy)' },
          { x: 56, y: 122, label: 'QUEUE', c: 'var(--am)' },
          { x: 264, y: 122, label: 'ALERT', c: 'var(--or)' },
        ].map((n) => (
          <g key={n.label}>
            <rect x={n.x} y={n.y} width="80" height="28" rx="4" fill="#0d1320" stroke={n.c} strokeWidth="1.4" />
            <text x={n.x + 40} y={n.y + 17} textAnchor="middle" fill="#e8f0ff" fontSize="9" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
        {/* Central self-healing orchestrator */}
        <circle cx="200" cy="96" r="28" fill="#0b1322" stroke="var(--ac)" strokeWidth="2" />
        <circle cx="200" cy="96" r="34" fill="none" stroke="var(--ac)" strokeOpacity="0.4" className="pa-pulse" />
        <text x="200" y="94" textAnchor="middle" fill="var(--acl)" fontSize="8.5" fontWeight="700" fontFamily="monospace">AGENT</text>
        <text x="200" y="106" textAnchor="middle" fill="rgba(232,240,255,0.7)" fontSize="7.5" fontFamily="monospace">PULSE</text>
      </svg>
    );
  }

  if (scene === 'anomaly') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        {/* Background chart grid */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          {[46, 82, 118, 154].map((y) => (
            <line key={y} x1="28" y1={y} x2="372" y2={y} />
          ))}
        </g>
        {/* KNN spatial cluster rings */}
        <circle cx="242" cy="64" r="34" fill="rgba(255,204,0,0.08)" stroke="var(--am)" strokeDasharray="4 3" className="pa-pulse" />
        {/* Sensor time-series polyline with sharp anomaly spike */}
        <polyline
          points="28,128 66,124 104,132 142,120 180,126 212,118 242,56 268,122 306,127 344,119 372,124"
          fill="none"
          stroke="var(--cy)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polyline
          points="28,128 66,124 104,132 142,120 180,126 212,118 242,56 268,122 306,127 344,119 372,124"
          fill="none"
          stroke="var(--am)"
          strokeWidth="2.2"
          strokeDasharray="10 180"
          className="pa-dash-long"
        />
        {/* Anomaly spike callout */}
        <circle cx="242" cy="56" r="5" fill="var(--or)" className="pa-pulse" />
        <rect x="256" y="42" width="96" height="20" rx="3" fill="#141824" stroke="var(--am)" strokeWidth="1.2" />
        <text x="304" y="55" textAnchor="middle" fill="var(--am)" fontSize="8.5" fontFamily="monospace">ANOMALY · 0.79 F1</text>
        <text x="36" y="168" fill="rgba(210,224,242,0.72)" fontSize="8.5" fontFamily="monospace">800K+ IOT READINGS · KNN + TEMPORAL</text>
      </svg>
    );
  }

  if (scene === 'skilldrift') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          {[42, 78, 114, 150].map((y) => (
            <line key={y} x1="30" y1={y} x2="370" y2={y} />
          ))}
        </g>
        {/* Multi-skill drift curves */}
        <path d="M32 140 C95 134, 150 112, 210 92 C270 72, 315 58, 366 44" fill="none" stroke="var(--cy)" strokeWidth="2.4" />
        <path d="M32 118 C100 122, 160 100, 220 104 C280 108, 320 82, 366 72" fill="none" stroke="var(--te)" strokeWidth="2" />
        <path d="M32 94 C105 98, 165 124, 225 130 C285 136, 325 128, 366 138" fill="none" stroke="var(--or)" strokeWidth="1.8" strokeOpacity="0.8" />
        {/* Sweeping time cursor */}
        <line x1="60" y1="32" x2="60" y2="156" stroke="var(--cy)" strokeWidth="1.5" strokeDasharray="3 3" className="pa-sweep-x" />
        <circle cx="366" cy="44" r="4.5" fill="var(--cy)" className="pa-pulse" />
        <circle cx="366" cy="72" r="4" fill="var(--te)" className="pa-pulse" />
        <text x="34" y="34" fill="var(--cyl)" fontSize="8.5" fontFamily="monospace">PYSPARK · APACHE SOLR · 100K+ PTS</text>
      </svg>
    );
  }

  if (scene === 'flight') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        {/* Flight route arcs */}
        <g fill="none" stroke="var(--am)" strokeWidth="1.6" strokeDasharray="5 4" className="pa-dash">
          <path d="M56 124 Q146 38 238 92" />
          <path d="M56 124 Q202 152 344 76" />
          <path d="M238 92 Q292 52 344 76" />
        </g>
        {/* Demand bars bottom right */}
        {[
          { x: 268, h: 24 },
          { x: 284, h: 36 },
          { x: 300, h: 28 },
          { x: 316, h: 46 },
          { x: 332, h: 38 },
        ].map((b, i) => (
          <rect
            key={b.x}
            x={b.x}
            y={162 - b.h}
            width="10"
            height={b.h}
            fill="var(--am)"
            opacity={0.45 + i * 0.12}
            className="pa-pulse"
          />
        ))}
        {/* Airport hubs */}
        {[
          { cx: 56, cy: 124, code: 'MAA' },
          { cx: 238, cy: 92, code: 'DXB' },
          { cx: 344, cy: 76, code: 'LHR' },
        ].map((h) => (
          <g key={h.code}>
            <circle cx={h.cx} cy={h.cy} r="5" fill="var(--am)" className="pa-pulse" />
            <text x={h.cx} y={h.cy + 16} textAnchor="middle" fill="var(--aml)" fontSize="8.5" fontFamily="monospace">{h.code}</text>
          </g>
        ))}
        <text x="34" y="34" fill="var(--aml)" fontSize="8.5" fontFamily="monospace">DEMAND ROUTES · -40% API LOAD</text>
      </svg>
    );
  }

  if (scene === 'embedded') {
    return (
      <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
        {/* PCB traces */}
        <g stroke="var(--te)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="pa-dash" fill="none">
          <path d="M74 96 L150 96" />
          <path d="M250 76 L320 76" />
          <path d="M250 116 L320 116" />
        </g>
        {/* Occupancy radar sensor */}
        <circle cx="62" cy="96" r="10" fill="#0d1624" stroke="var(--cy)" strokeWidth="1.6" />
        <circle cx="62" cy="96" r="22" fill="none" stroke="var(--cy)" strokeOpacity="0.45" className="pa-pulse" />
        {/* Raspberry Pi Pico chip */}
        <rect x="150" y="62" width="100" height="68" rx="5" fill="#0d1624" stroke="var(--te)" strokeWidth="2" />
        <text x="200" y="92" textAnchor="middle" fill="var(--te)" fontSize="10" fontWeight="700" fontFamily="monospace">RP2040</text>
        <text x="200" y="108" textAnchor="middle" fill="rgba(232,240,255,0.75)" fontSize="8" fontFamily="monospace">MICROPYTHON</text>
        {/* Relay / HVAC outputs */}
        <rect x="320" y="64" width="52" height="24" rx="3" fill="#0d1624" stroke="var(--am)" strokeWidth="1.4" />
        <text x="346" y="79" textAnchor="middle" fill="var(--am)" fontSize="8.5" fontFamily="monospace">LIGHT</text>
        <rect x="320" y="104" width="52" height="24" rx="3" fill="#0d1624" stroke="var(--or)" strokeWidth="1.4" />
        <text x="346" y="119" textAnchor="middle" fill="var(--orl)" fontSize="8.5" fontFamily="monospace">HVAC</text>
        <text x="34" y="34" fill="var(--tel)" fontSize="8.5" fontFamily="monospace">WOKWI SIM · 31 CHECKS PASSING</text>
      </svg>
    );
  }

  // cubesat
  return (
    <svg className="p-anim" viewBox="0 0 400 186" aria-hidden="true">
      {/* Orbital arc */}
      <ellipse cx="200" cy="110" rx="144" ry="44" fill="none" stroke="var(--cy)" strokeOpacity="0.32" strokeWidth="1.4" strokeDasharray="5 5" className="pa-dash" />
      {/* CubeSat body + solar wings */}
      <g className="pa-float">
        <rect x="132" y="84" width="44" height="16" fill="rgba(0,212,255,0.18)" stroke="var(--cy)" strokeWidth="1.3" />
        <rect x="224" y="84" width="44" height="16" fill="rgba(0,212,255,0.18)" stroke="var(--cy)" strokeWidth="1.3" />
        <rect x="180" y="74" width="40" height="36" rx="3" fill="#0d1624" stroke="var(--or)" strokeWidth="1.8" />
        <text x="200" y="95" textAnchor="middle" fill="var(--orl)" fontSize="8.5" fontWeight="700" fontFamily="monospace">OBC</text>
      </g>
      {/* Telemetry pulses */}
      <circle cx="200" cy="126" r="3" fill="var(--te)" className="pa-pulse" />
      <text x="34" y="34" fill="var(--cyl)" fontSize="8.5" fontFamily="monospace">ARM CORTEX-M · RTOS · ADCS STUDY</text>
    </svg>
  );
}
