import { useEffect, useRef, useState } from 'react';

const PROMPT = 'pick the yellow cube, place it on the right belt';

const PHASES: Array<[number, string, number, number]> = [
  [0.12, 'DETECTING', -45, -100],
  [0.18, 'GRASPING', -55, -110],
  [0.34, 'LIFTING', -38, -90],
  [0.54, 'TRANSPORTING', 0, -15],
  [0.74, 'TRANSPORTING', 45, 100],
  [0.86, 'PLACING', 55, 110],
  [1.0, 'RETURNING', -20, -45],
];

/** CSS pick-and-place arm with language prompt, IK arc, detection box, live joint readouts, and pause control. */
export function RobotArm() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [typed, setTyped] = useState(PROMPT.length);
  const [telemetry, setTelemetry] = useState({ phase: 'DETECTING', j1: -45, j2: -100 });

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
    const typeId = window.setInterval(
      () => setTyped((n) => (n >= PROMPT.length + 34 ? 0 : n + 1)),
      68,
    );
    const start = performance.now();
    const phaseId = window.setInterval(() => {
      const cycle = ((performance.now() - start) % 8000) / 8000;
      const found = PHASES.find(([max]) => cycle < max) ?? PHASES[0];
      setTelemetry({ phase: found[1], j1: found[2], j2: found[3] });
    }, 180);

    return () => {
      window.clearInterval(typeId);
      window.clearInterval(phaseId);
    };
  }, [running]);

  return (
    <div ref={stageRef} className={`glass a-or stage rv rt${running ? '' : ' paused'}`}>
      <span className="px stlab">SO-101.SIM // PICK &amp; PLACE</span>
      <div className="px readout" aria-hidden="true">
        <span>J1 · {telemetry.j1}°</span>
        <span>J2 · {telemetry.j2}°</span>
        <span style={{ color: 'var(--te)' }}>POLICY: VLA</span>
        <span className="phase">STATE: {telemetry.phase}</span>
      </div>
      <div className="glass a-te prompt" aria-hidden="true">
        &gt; {PROMPT.slice(0, Math.min(typed, PROMPT.length))}
        <span className="cur" />
      </div>
      <svg className="ik-arc" viewBox="0 0 500 370" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 110 296 Q 250 118 390 296"
          fill="none"
          stroke="rgba(0, 255, 212, 0.34)"
          strokeWidth="2"
        />
      </svg>
      <div className="arm-floor" aria-hidden="true" />
      <div className="belt l" aria-hidden="true" />
      <div className="belt r" aria-hidden="true" />
      <div className="blk src" aria-hidden="true" />
      <div className="bbox" aria-hidden="true" />
      <div className="blk dst" aria-hidden="true" />
      <div className="abase" aria-hidden="true">
        <span className="led" />
      </div>
      <div className="aturret" aria-hidden="true" />
      <div className="seg1" aria-hidden="true">
        <span className="joint j1" />
        <div className="seg2">
          <span className="joint j2" />
          <div className="grip" />
          <div className="fing a" />
          <div className="fing b" />
          <div className="carry" />
        </div>
      </div>
      <button
        type="button"
        className="px stage-ctrl"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume robot arm simulation' : 'Pause robot arm simulation'}
      >
        {paused ? '▶ PLAY' : '❚❚ PAUSE'}
      </button>
    </div>
  );
}
