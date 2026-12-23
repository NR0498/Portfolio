import { useEffect, useRef, useState } from 'react';

const STARS = Array.from({ length: 18 }, (_, k) => ({
  left: `${(k * 53) % 98}%`,
  top: `${(k * 29) % 48}%`,
  animationDelay: `${(k % 5) * 0.4}s`,
}));

const WAYPOINTS = [10, 34, 58, 84];

/** Autonomous surface vehicle sailing between waypoints with synced waypoint lock-on and pause control. */
export function AsvScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [activeWp, setActiveWp] = useState(0);
  const [t, setT] = useState({ lat: 12.9512, lon: 80.2134, hdg: 84, spd: 1.8, rssi: -71 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !paused && inView;

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const cycle = ((performance.now() - start) % 16000) / 16000;
      const leg = cycle < 0.5 ? cycle * 2 : (1 - cycle) * 2;
      const wpIdx = Math.min(WAYPOINTS.length - 1, Math.round(leg * (WAYPOINTS.length - 1)));
      setActiveWp(wpIdx);

      setT({
        lat: 12.9504 + leg * 0.0021,
        lon: 80.2118 + leg * 0.0044,
        hdg: cycle < 0.5 ? 84 + Math.round(Math.sin(cycle * Math.PI * 6) * 3) : 264 + Math.round(Math.sin(cycle * Math.PI * 6) * 3),
        spd: 1.6 + Math.abs(Math.sin(leg * Math.PI)) * 0.6,
        rssi: -(67 + Math.round(leg * 8)),
      });
    }, 600);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div ref={stageRef} className={`glass a-cy stage rv lf${running ? '' : ' paused'}`}>
      <span className="px stlab">ASV.MISSION // LIVE TELEMETRY</span>
      <div className="sky" aria-hidden="true" />
      {STARS.map((s, i) => (
        <span key={i} className="star" style={s} aria-hidden="true" />
      ))}
      <div className="glass a-cy px hud" aria-hidden="true">
        <b>LAT</b>
        <span>{t.lat.toFixed(4)} N</span>
        <b>LON</b>
        <span>{t.lon.toFixed(4)} E</span>
        <b>HDG</b>
        <span>{String(t.hdg).padStart(3, '0')}°</span>
        <b>SPD</b>
        <span>{t.spd.toFixed(1)} kn</span>
        <b>LORA</b>
        <span>{t.rssi} dBm</span>
        <b>GPS</b>
        <span>
          <span className="blink">●</span> FIX
        </span>
      </div>
      <div className="sea" aria-hidden="true">
        <div className="wave w1" />
        <div className="wave w2" />
        <div className="wave w3" />
      </div>
      <div className="route" aria-hidden="true" />
      {WAYPOINTS.map((x, i) => (
        <span key={x} aria-hidden="true">
          <span className={`wp${i === activeWp ? ' lit' : ''}`} style={{ left: `${x}%` }} />
          <span className={`px wpl${i === activeWp ? ' lit' : ''}`} style={{ left: `${x}%` }}>
            WP{i + 1}
          </span>
        </span>
      ))}
      <div className="asv-lane" aria-hidden="true">
        <div className="asv-move">
          <div className="asv-flip">
            <div className="asv">
              <div className="wake" />
              <div className="hull" />
              <div className="hstripe" />
              <div className="cabin" />
              <div className="mast" />
              <div className="ant" />
              <span className="ring" />
              <span className="ring r2" />
            </div>
          </div>
        </div>
      </div>
      <div className="sonar" aria-hidden="true">
        <div className="sweep" />
        <span className="blip" style={{ left: 28, top: 30 }} />
        <span className="blip" style={{ left: 60, top: 52 }} />
      </div>
      <button
        type="button"
        className="px stage-ctrl"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume ASV telemetry animation' : 'Pause ASV telemetry animation'}
      >
        {paused ? '▶ PLAY' : '❚❚ PAUSE'}
      </button>
    </div>
  );
}
