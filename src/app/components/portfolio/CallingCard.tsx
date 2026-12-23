import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolio } from '../../portfolioData';

const MONOGRAM = ['f..f.ccc.', 'ff.f.c..c', 'f.ff.ccc.', 'f..f.c.c.', 'f..f.c..c'].join('').split('');

interface CallingCardProps {
  /** Called when the card starts its exit — the site begins fading in underneath. */
  onLeave: () => void;
  /** Called once the exit animation has finished. */
  onDone: () => void;
}

export function CallingCard({ onLeave, onDone }: CallingCardProps) {
  const [leaving, setLeaving] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const leavingRef = useRef(false);
  const tiltRef = useRef<HTMLDivElement>(null);
  const holoRef = useRef<HTMLDivElement>(null);

  const start = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    onLeave();
    window.setTimeout(onDone, 860);
  }, [onLeave, onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        start();
      } else if (e.key === ' ' || e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [start]);

  // Smooth rAF-lerped 3D mouse tilt & holographic foil tracking (desktop fine pointer only).
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let hx = 50;
    let hy = 50;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      if (tiltRef.current) {
        tiltRef.current.style.setProperty('--rx', `${cy.toFixed(2)}deg`);
        tiltRef.current.style.setProperty('--ry', `${cx.toFixed(2)}deg`);
      }
      if (holoRef.current) {
        holoRef.current.style.setProperty('--hx', `${hx.toFixed(1)}%`);
        holoRef.current.style.setProperty('--hy', `${hy.toFixed(1)}%`);
      }
      const moving = Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05;
      rafId = moving ? window.requestAnimationFrame(tick) : 0;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tx = nx * 16;
      ty = -ny * 12;
      hx = Math.max(0, Math.min(100, (e.clientX / window.innerWidth) * 100));
      hy = Math.max(0, Math.min(100, (e.clientY / window.innerHeight) * 100));
      schedule();
    };

    const onLeaveWin = () => {
      tx = 0;
      ty = 0;
      hx = 50;
      hy = 50;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeaveWin);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeaveWin);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`intro${leaving ? ' leaving' : ''}`} onClick={start} role="dialog" aria-modal="true" aria-label="Calling card">
      <button type="button" className="px skip" onClick={start}>
        SKIP [ESC]
      </button>
      <div className="stagep">
        <div className="spin">
          <div ref={tiltRef} className="tilt-wrap">
            <div
              className={`ccard${flipped ? ' flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label="Flip calling card"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped((f) => !f);
              }}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.stopPropagation();
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              <div className="face glass cf">
                <div ref={holoRef} className="holo" />
                <div className="photo px">
                  {portfolio.photo ? (
                    <img src={portfolio.photo} alt={portfolio.name} />
                  ) : (
                    <>
                      <span className="avatar-monogram" style={{ fontSize: 32 }}>
                        NR
                      </span>
                      <span className="mono">DEV · AI</span>
                    </>
                  )}
                </div>
                <div className="cinfo">
                  <span className="px clab">// CALLING.CARD</span>
                  <h2 className="px cname">
                    NAYAN
                    <br />
                    RAJ
                  </h2>
                  <span className="px ctitle">
                    COMPUTER VISION · PHYSICAL AI
                    <br />
                    MULTIMODAL · FULL-STACK
                  </span>
                  <div className="cchips px">
                    <span>ML/AI</span>
                    <span>DATA</span>
                    <span>ROBOTICS</span>
                    <span>CV</span>
                    <span>FULL-STACK</span>
                  </div>
                  <div className="cmeta px">
                    <span>✉ {portfolio.contact.email}</span>
                    <span>☎ {portfolio.contact.phone}</span>
                    <span>⌂ github.com/NR0498</span>
                  </div>
                </div>
                <span className="chipset" />
              </div>
              <div className="face back glass cb">
                <div className="mono-logo">
                  {MONOGRAM.map((c, i) => (
                    <i key={i} className={c === '.' ? '' : c} />
                  ))}
                </div>
                <span className="px" style={{ fontSize: 9.5, color: 'var(--cy)' }}>
                  PLAYER 1 · READY
                </span>
                <span className="px hint2">{portfolio.contact.location.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="px hint2">CLICK CARD OR PRESS [F] TO FLIP</span>
      <button type="button" className="px btn primary start" onClick={start}>
        PRESS START ▶
      </button>
    </div>
  );
}
