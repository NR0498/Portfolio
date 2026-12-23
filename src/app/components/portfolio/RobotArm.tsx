import { useEffect, useState } from 'react';

const PROMPT = 'pick the yellow cube, place it on the right belt';

const PHASES: Array<[number, string]> = [
  [0.12, 'DETECTING'],
  [0.18, 'GRASPING'],
  [0.34, 'LIFTING'],
  [0.72, 'TRANSPORTING'],
  [0.86, 'PLACING'],
  [1.0, 'RETURNING'],
];

/** CSS pick-and-place arm with a language prompt, detection box, and synced phase readout. */
export function RobotArm() {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState('DETECTING');

  useEffect(() => {
    const typeId = window.setInterval(
      () => setTyped((n) => (n >= PROMPT.length + 30 ? 0 : n + 1)),
      68,
    );
    const start = performance.now();
    const phaseId = window.setInterval(() => {
      const cycle = ((performance.now() - start) % 8000) / 8000;
      const found = PHASES.find(([max]) => cycle < max);
      if (found) setPhase(found[1]);
    }, 180);

    return () => {
      window.clearInterval(typeId);
      window.clearInterval(phaseId);
    };
  }, []);

  return (
    <div className="glass a-or stage rv rt" aria-hidden="true">
      <span className="px stlab">SO-101.SIM // PICK &amp; PLACE</span>
      <div className="px readout">
        <span>J1 · SHOULDER</span>
        <span>J2 · ELBOW</span>
        <span style={{ color: 'var(--te)' }}>POLICY: VLA</span>
        <span className="phase">STATE: {phase}</span>
      </div>
      <div className="glass a-te prompt">
        &gt; {PROMPT.slice(0, Math.min(typed, PROMPT.length))}
        <span className="cur" />
      </div>
      <div className="arm-floor" />
      <div className="belt l" />
      <div className="belt r" />
      <div className="blk src" />
      <div className="bbox" />
      <div className="blk dst" />
      <div className="abase">
        <span className="led" />
      </div>
      <div className="aturret" />
      <div className="seg1">
        <span className="joint j1" />
        <div className="seg2">
          <span className="joint j2" />
          <div className="grip" />
          <div className="fing a" />
          <div className="fing b" />
          <div className="carry" />
        </div>
      </div>
    </div>
  );
}
