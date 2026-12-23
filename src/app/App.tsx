import { CSSProperties, FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AsvScene } from './components/portfolio/AsvScene';
import { CallingCard } from './components/portfolio/CallingCard';
import { ProjectGallery } from './components/portfolio/ProjectGallery';
import { RobotArm } from './components/portfolio/RobotArm';
import { classLogo, logoRows, navigationItems, portfolio } from './portfolioData';

const ACCENTS = ['a-or', 'a-cy', 'a-am', 'a-te'];
const BLOCKS = Array.from({ length: 10 }, (_, i) => ({
  cls: `fb ${ACCENTS[i % 4]}${i % 3 === 1 ? ' d2' : i % 3 === 2 ? ' d3' : ''}`,
  style: { '--s': `${18 + ((i * 37) % 30)}px`, left: `${(i * 83) % 92}%`, top: `${(i * 47 + 8) % 92}%` } as CSSProperties,
  par: 0.035 + (i % 4) * 0.03,
}));
const MOTES = Array.from({ length: 16 }, (_, i) => ({
  cls: `mote ${ACCENTS[i % 4]}`,
  style: {
    left: `${(i * 61 + 7) % 96}%`,
    top: `${(i * 37 + 11) % 94}%`,
    animationDelay: `${-(i * 0.7).toFixed(1)}s`,
    animationDuration: `${7 + (i % 5) * 2}s`,
  } as CSSProperties,
}));

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 980 ? 104 : 16);
  window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="sec-head rv lf">
      <h2 className="px h2">{title}</h2>
    </div>
  );
}

/**
 * Smooth GPU-composited scroll & ambient motion engine:
 * - Progressive motion-live gating (never hides content in reduced-motion or static stills)
 * - Reveal-once IntersectionObserver + viewport sweep fallback so no card ever gets stuck dim
 * - Active section tracking
 * - Single rAF loop with damped interpolation for XP bar, sidebar telemetry, scene crossfades,
 *   parallax blocks/grid, hero depth, and smooth cursor glow
 * - Pointer-tracked specular spotlight across .glass surfaces
 */
function usePortfolioMotion(setActive: (id: string) => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const isHeadlessStill = /HeadlessChrome/i.test(navigator.userAgent);
    const liveMotion = !prefersReduced && !isHeadlessStill;

    if (liveMotion) {
      document.documentElement.classList.add('motion-live');
    } else {
      document.documentElement.classList.remove('motion-live');
    }

    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.rv'));

    const groups = new Map<Element | null, number>();
    reveals.forEach((el) => {
      const i = groups.get(el.parentElement) ?? 0;
      el.style.transitionDelay = `${Math.min(i * 0.065, 0.24)}s`;
      groups.set(el.parentElement, i + 1);
    });

    const revealVisible = () => {
      const limit = window.innerHeight * 0.96;
      reveals.forEach((el) => {
        if (el.classList.contains('in')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) el.classList.add('in');
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            revealObserver.unobserve(en.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
    );

    if (!liveMotion) {
      reveals.forEach((el) => el.classList.add('in'));
    } else {
      reveals.forEach((el) => el.classList.remove('in'));
      reveals.forEach((el) => revealObserver.observe(el));
      revealVisible();
    }

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-40% 0px -52% 0px' },
    );
    navigationItems.forEach(({ id }) => {
      const s = document.getElementById(id);
      if (s) navObserver.observe(s);
    });

    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-par]'));
    const xpbar = document.getElementById('xpbar');
    const sideProg = document.getElementById('side-prog');
    const sidePct = document.getElementById('side-pct');
    const heroInner = document.getElementById('hero-inner');
    const glow = document.getElementById('cglow');

    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;
    let targetX = -600;
    let targetY = -600;
    let glowX = -600;
    let glowY = -600;
    let rafId = 0;
    let lastPct = -1;

    const applyVisuals = (scrollY: number) => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, scrollY / max));

      if (xpbar) xpbar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (sideProg) sideProg.style.transform = `scaleX(${p.toFixed(4)})`;

      const pct = Math.round(p * 100);
      if (sidePct && pct !== lastPct) {
        lastPct = pct;
        sidePct.textContent = `${String(pct).padStart(3, '0')}%`;
      }

      scenes.forEach((s, i) => {
        s.style.opacity = Math.max(0, 1 - Math.abs(p - i / 3) * 3.1).toFixed(3);
      });

      if (liveMotion) {
        revealVisible();

        parallax.forEach((el) => {
          const factor = Number(el.dataset.par || 0);
          el.style.transform = `translate3d(0, ${(-scrollY * factor).toFixed(2)}px, 0)`;
        });

        if (heroInner) {
          const vh = Math.max(480, window.innerHeight);
          const hp = Math.max(0, Math.min(1, scrollY / (vh * 0.85)));
          heroInner.style.transform = `translate3d(0, ${(hp * 42).toFixed(2)}px, 0)`;
          heroInner.style.opacity = (1 - hp * 0.68).toFixed(3);
        }
      }
    };

    const tick = () => {
      const ease = liveMotion ? 0.13 : 1;
      currentScroll += (targetScroll - currentScroll) * ease;
      if (Math.abs(targetScroll - currentScroll) < 0.25) currentScroll = targetScroll;
      applyVisuals(currentScroll);

      if (finePointer && liveMotion && glow) {
        glowX += (targetX - glowX) * 0.1;
        glowY += (targetY - glowY) * 0.1;
        glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
      }

      const moving =
        Math.abs(targetScroll - currentScroll) >= 0.25 ||
        (finePointer && liveMotion && (Math.abs(targetX - glowX) >= 0.5 || Math.abs(targetY - glowY) >= 0.5));
      rafId = moving ? window.requestAnimationFrame(tick) : 0;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
      schedule();
    };

    let activeGlass: HTMLElement | null = null;
    const clearGlass = () => {
      if (activeGlass) {
        activeGlass.style.setProperty('--spot', '0');
        activeGlass = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || !liveMotion) return;
      targetX = e.clientX;
      targetY = e.clientY;
      schedule();

      const el = (e.target as HTMLElement | null)?.closest('.glass') as HTMLElement | null;
      if (el !== activeGlass) {
        clearGlass();
        activeGlass = el;
      }
      if (activeGlass) {
        const rect = activeGlass.getBoundingClientRect();
        activeGlass.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        activeGlass.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
        activeGlass.style.setProperty('--spot', '1');
      }
    };

    const onResize = () => {
      targetScroll = window.scrollY;
      applyVisuals(currentScroll);
    };

    applyVisuals(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (finePointer && liveMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', clearGlass);
    }

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (finePointer && liveMotion) {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', clearGlass);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      clearGlass();
    };
  }, [setActive, enabled]);
}

function NavButtons({ active, onIndicator }: { active: string; onIndicator?: (y: number, h: number) => void }) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!onIndicator) return;
    const sync = () => {
      const btn = refs.current[active];
      if (btn) onIndicator(btn.offsetTop, btn.offsetHeight);
    };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [active, onIndicator]);

  return (
    <>
      {navigationItems.map((n) => (
        <button
          key={n.id}
          ref={(el) => { refs.current[n.id] = el; }}
          type="button"
          className={`px nb${active === n.id ? ' on' : ''}`}
          onClick={() => scrollToSection(n.id)}
          aria-current={active === n.id ? 'page' : undefined}
        >
          <span className="nb-arrow">&gt;</span>
          <span>{n.label}</span>
        </button>
      ))}
    </>
  );
}

/** Dual-row scrolling tech stack marquee with off-screen auto-pause and hover pause. */
function TechMarquee() {
  const wrapRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={wrapRef}
      className={`mq-wrap rv up${inView ? '' : ' paused'}`}
      aria-label="Technologies marquee"
    >
      <div className="px mq-meta">
        <span>TECH.STACK // LIVE FEED</span>
        <span>HOVER TO PAUSE</span>
      </div>
      {[logoRows.ai, logoRows.web].map((row, r) => (
        <div key={r} className="mq">
          <div className={`track${r ? ' rev' : ''}`}>
            {[...row, ...row].map((l, i) => (
              <div key={`${l.name}-${i}`} className={`logo${r === 0 ? ' warm' : ''}`}>
                <img src={l.src} alt={l.name} loading="lazy" />
                <span className="px">{l.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState('home');
  // 'card': only the calling card is visible · 'leaving': card exits while the site fades in · 'done'
  const [intro, setIntro] = useState<'card' | 'leaving' | 'done'>(() =>
    window.location.hash.includes('skipintro') ? 'done' : 'card',
  );
  const [spotlightClass, setSpotlightClass] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState('');
  const [formOk, setFormOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [navInd, setNavInd] = useState({ y: 0, h: 38 });
  const siteVisible = intro !== 'card';

  const handleIndicator = useCallback((y: number, h: number) => {
    setNavInd({ y, h });
  }, []);

  usePortfolioMotion(setActive, siteVisible);

  // Lock scrolling while the card is up so the hidden page can't move underneath it.
  useEffect(() => {
    if (siteVisible) return;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = prev;
    };
  }, [siteVisible]);

  function replayCard() {
    setIntro('card');
  }

  function jumpToClass(idx: number, title: string) {
    scrollToSection(`skill-card-${idx}`);
    setSpotlightClass(title);
    window.setTimeout(() => {
      setSpotlightClass((curr) => (curr === title ? null : curr));
    }, 2400);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setFormOk(false);
    setFormNotice('Sending your message...');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          website: data.get('website'),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Unable to send your message right now.');
      form.reset();
      setFormOk(true);
      setFormNotice('Message sent. Thank you — I will get back to you soon.');
    } catch (error) {
      setFormOk(false);
      setFormNotice(error instanceof Error ? error.message : 'Unable to send your message right now.');
    } finally {
      setSending(false);
    }
  }

  const { current, previous } = portfolio.experience;
  const activeIdx = Math.max(0, navigationItems.findIndex((n) => n.id === active));
  const activeLabel = navigationItems[activeIdx]?.label ?? 'HOME';
  const hasCertificates = portfolio.certificates.length > 0;
  const hasWriting = Boolean(portfolio.latestPost || portfolio.activities.length > 0);

  return (
    <div className="root">
      <div className={`site${siteVisible ? ' ready' : ''}`} aria-hidden={!siteVisible}>
        {/* BACKGROUND — scenes, parallax grid, floating glass blocks, ambient motes, scanlines & cursor glow */}
        <div className="bgfx" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`scene sc${i + 1}`} data-scene={i} />
          ))}
          <div className="grid-bg" data-par="0.06" />
          <div className="vign" />
          {BLOCKS.map((b, i) => (
            <div key={i} className={b.cls} style={b.style} data-par={b.par} />
          ))}
          {MOTES.map((m, i) => (
            <span key={i} className={m.cls} style={m.style} />
          ))}
        </div>
        <div className="scanlines" aria-hidden="true" />
        <div className="cglow" id="cglow" aria-hidden="true" />
        <div className="xp" id="xpbar" aria-hidden="true" />

        {/* SIDEBAR + MOBILE HEADER */}
        <aside className="side">
          <p className="px kicker">// PORTFOLIO.EXE</p>
          <p className="px brand">{portfolio.shortName}</p>
          <div className="bar" />
          <nav className="nav" aria-label="Primary navigation">
            <span
              className="nav-ind"
              aria-hidden="true"
              style={{ '--ind-y': `${navInd.y}px`, '--ind-h': `${navInd.h}px` } as CSSProperties}
            />
            <NavButtons active={active} onIndicator={handleIndicator} />
          </nav>
          <button type="button" className="px cardbtn" onClick={replayCard}>
            ▶ CALLING CARD
          </button>

          <div className="side-footer">
            <div className="px side-telemetry">
              <span>
                {String(activeIdx + 1).padStart(2, '0')}/{String(navigationItems.length).padStart(2, '0')} · {activeLabel}
              </span>
              <span id="side-pct">000%</span>
            </div>
            <div className="side-bar" aria-hidden="true">
              <i id="side-prog" />
            </div>
            <p className="px online">
              <span className="blink" aria-hidden="true">●</span> ONLINE
            </p>
          </div>
        </aside>

        <header className="mtop">
          <div className="row">
            <span className="px" style={{ fontSize: 12, color: 'var(--or)', textShadow: '2px 2px 0 var(--ord)' }}>
              {portfolio.shortName}
            </span>
            <button type="button" className="px btn sm cy" onClick={replayCard}>
              ▶ CARD
            </button>
          </div>
          <nav className="mnav" aria-label="Mobile navigation">
            <NavButtons active={active} />
          </nav>
        </header>

        <main className="main">
          <div className="main-inner">
            {/* HERO */}
            <section id="home" className="hero">
              <div id="hero-inner" className="hero-inner">
                <div className="avatar px hr hr-pop" style={{ '--d': 0 } as CSSProperties}>
                  {portfolio.photo ? (
                    <img src={portfolio.photo} alt={portfolio.name} />
                  ) : (
                    <>
                      <span className="avatar-monogram">NR</span>
                      <span className="avatar-sub">AI · ROBOTICS</span>
                    </>
                  )}
                </div>
                <h1 className="px h1 hr" style={{ '--d': 1 } as CSSProperties}>
                  {portfolio.name}
                </h1>
                <p className="px role hr" style={{ '--d': 2 } as CSSProperties}>
                  {portfolio.role}
                </p>
                <p className="body tagline hr" style={{ '--d': 3 } as CSSProperties}>
                  {portfolio.tagline}
                </p>
                <div className="hr" style={{ '--d': 4 } as CSSProperties}>
                  <span className="px status">
                    <span className="blink" aria-hidden="true">●</span> {portfolio.status}
                  </span>
                </div>
                <div className="chips hr" style={{ '--d': 5 } as CSSProperties}>
                  {portfolio.classes.map((c, idx) => (
                    <button
                      key={c.title}
                      type="button"
                      className={`px chip ${c.accent}`}
                      onClick={() => jumpToClass(idx, c.title)}
                    >
                      {c.short}
                    </button>
                  ))}
                </div>
                <div className="ctas hr" style={{ '--d': 6 } as CSSProperties}>
                  <button type="button" className="px btn primary" onClick={() => scrollToSection('projects')}>
                    VIEW PROJECTS
                  </button>
                  <button type="button" className="px btn cy" onClick={() => scrollToSection('contact')}>
                    CONTACT ME
                  </button>
                </div>
                <button
                  type="button"
                  className="px scroll-cue hr"
                  style={{ '--d': 7 } as CSSProperties}
                  onClick={() => scrollToSection('about')}
                  aria-label="Scroll to About section"
                >
                  <span>SCROLL</span>
                  <span className="chev">▾</span>
                </button>
              </div>
            </section>

            {/* SCROLLING TECH LOGO GALLERY */}
            <TechMarquee />

            {/* ABOUT */}
            <section id="about" className="sec a-cy">
              <SectionHeading title="// ABOUT.ME" />
              <div className="g2">
                <div className="glass a-cy pad rv lf">
                  <span className="px tag">MY.STORY</span>
                  {portfolio.about.paragraphs.map((p) => (
                    <p key={p} className="body" style={{ margin: '0 0 16px' }}>
                      {p}
                    </p>
                  ))}
                </div>
                <div className="glass a-or pad rv rt">
                  <span className="px tag">HIGHLIGHTS</span>
                  {portfolio.about.highlights.map((h) => (
                    <div key={h.text} className="li body a-or">
                      <span className="ic" aria-hidden="true">{h.icon}</span>
                      <span>{h.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {portfolio.workbench.length > 0 && (
                <div className="glass a-te pad rv up wb-wrap">
                  <span className="px tag">WORKBENCH // EXPLORING</span>
                  <div className="wb-grid">
                    {portfolio.workbench.map((w) => (
                      <div key={w.title} className={`wb-card ${w.accent}`}>
                        <div className="wb-head">
                          <h3 className="px">{w.title}</h3>
                          <span className={`px wb-status${w.status === 'PLANNED' ? ' planned' : ''}`}>{w.status}</span>
                        </div>
                        <p className="body">{w.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* CLASSES + SKILLS */}
            <section id="skills" className="sec a-te">
              <SectionHeading title="// CLASS.SELECT" />
              <p className="body sub rv up">Roles I can step into, and the skills each one unlocks.</p>
              <div className="classes">
                {portfolio.classes.map((c, idx) => (
                  <div
                    key={c.title}
                    id={`skill-card-${idx}`}
                    className={`glass rc rv fl ${c.accent}${spotlightClass === c.title ? ' spotlight' : ''}`}
                  >
                    <div className="top">
                      <div className="ico px" aria-hidden="true">{c.icon}</div>
                      <div>
                        <span className="px cls">{c.cls}</span>
                        <h3 className="px">{c.title}</h3>
                      </div>
                    </div>
                    <p className="body desc">{c.desc}</p>
                    <div className="px tree">
                      <span>SKILL TREE</span>
                      <span>{c.skills.length} UNLOCKED</span>
                    </div>
                    <div className="skl">
                      {c.skills.map((s, i) => (
                        <span key={s} style={{ '--i': i } as CSSProperties}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mini">
                      {c.logos.map(([slug, name]) => (
                        <img key={slug + name} src={classLogo(slug, c.hex)} alt={name} title={name} loading="lazy" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className="sec a-or">
              <SectionHeading title="// WORK.EXP" />

              <div className="exp">
                <div className="glass a-or ex rv lf">
                  <span className="px tag">CURRENT.QUEST</span>
                  <div className="head">
                    {current.when && <span className="px when ph">{current.when}</span>}
                    <span className="px badge">
                      <span className="blink" aria-hidden="true">●</span> ACTIVE
                    </span>
                  </div>
                  <h3 className="px">{current.title}</h3>
                  <div className="px focus">{current.focus}</div>
                  <div className="px org">{current.org}</div>
                  <ul>
                    {current.bullets.map((b) => (
                      <li key={b} className="body">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="tags">
                    {current.tags.map((t) => (
                      <span key={t} className="px tg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <RobotArm />
              </div>

              <div className="exp">
                <AsvScene />
                <div className="glass a-cy ex rv rt">
                  <span className="px tag">QUEST.COMPLETE</span>
                  {previous.when && <span className="px when ph">{previous.when}</span>}
                  <h3 className="px">{previous.title}</h3>
                  {previous.focus && <div className="px focus">{previous.focus}</div>}
                  <div className="px org">{previous.org}</div>
                  <ul>
                    {previous.bullets.map((b) => (
                      <li key={b} className="body">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="tags">
                    {previous.tags.map((t) => (
                      <span key={t} className="px tg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="sec a-cy">
              <SectionHeading title="// PROJECTS" />
              <ProjectGallery />
            </section>

            {/* CERTIFICATES — renders only when verified entries are present */}
            {hasCertificates && (
              <section id="certificates" className="sec a-am">
                <SectionHeading title="// CERTIFICATES" />
                <div className="g3">
                  {portfolio.certificates.map((c) => (
                    <div key={c.title} className="glass a-am cert rv fl">
                      <span className="ci" aria-hidden="true">{c.icon}</span>
                      <div>
                        <h3 className="px">{c.title}</h3>
                        <p className="px">{c.issuer}</p>
                        <p className="px cert-date">{c.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* WRITING — renders only when published posts or updates are present */}
            {hasWriting && (
              <section id="writing" className="sec a-te">
                <SectionHeading title="// WRITING" />
                <div className="g2">
                  {portfolio.latestPost && (
                    <div className="glass a-te pad rv lf">
                      <span className="px tag">LATEST.UPDATE</span>
                      <h3 className="px" style={{ fontSize: 11.5, lineHeight: 1.75, color: 'var(--te)', margin: 0 }}>
                        {portfolio.latestPost.title}
                      </h3>
                      <p className="body" style={{ margin: '14px 0' }}>
                        {portfolio.latestPost.summary}
                      </p>
                      <p className="px" style={{ fontSize: 8, color: 'rgba(128,255,232,.78)' }}>
                        {portfolio.latestPost.date} · {portfolio.latestPost.readingTime}
                      </p>
                      <a
                        className="px btn cy"
                        style={{ marginTop: 14 }}
                        href={portfolio.latestPost.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        READ UPDATE
                      </a>
                    </div>
                  )}
                  {portfolio.activities.length > 0 && (
                    <div className="glass a-cy pad rv rt">
                      <span className="px tag">NOW.LOG</span>
                      {portfolio.activities.map((a) => (
                        <div key={a.text} className="li body a-cy">
                          <span className="ic" aria-hidden="true">{a.icon}</span>
                          <div>
                            <div>{a.text}</div>
                            <div style={{ opacity: 0.68, fontSize: 18 }}>{a.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* CONTACT — delivery is handled by api/contact.ts on Vercel. */}
            <section id="contact" className="sec a-or">
              <SectionHeading title="// CONTACT" />
              <div className="g2">
                <div className="glass a-or pad rv lf">
                  <span className="px tag">GET.IN.TOUCH</span>
                  <p className="body" style={{ color: 'rgba(255,214,170,.94)', margin: 0 }}>
                    {portfolio.contact.availability}
                  </p>
                  <div className="ct px">
                    <div className="ct-row">
                      <b>EMAIL</b>
                      <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
                      <button
                        type="button"
                        className="px btn xs cy copy-btn"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                      >
                        {copiedEmail ? 'COPIED ✓' : 'COPY'}
                      </button>
                    </div>
                    <div className="ct-row">
                      <b>PHONE</b>
                      <a href={portfolio.contact.phoneHref}>{portfolio.contact.phone}</a>
                    </div>
                    <div className="ct-row">
                      <b>BASE</b>
                      <span>{portfolio.contact.location}</span>
                    </div>
                  </div>
                  <div className="socials">
                    <a className="px btn sm cy" href={portfolio.contact.github} target="_blank" rel="noreferrer">
                      GITHUB ↗
                    </a>
                    {portfolio.contact.linkedin && (
                      <a className="px btn sm cy" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">
                        LINKEDIN ↗
                      </a>
                    )}
                    <a className="px btn sm primary" href={`mailto:${portfolio.contact.email}`}>
                      EMAIL ME
                    </a>
                  </div>
                </div>
                <form className="glass a-or pad rv rt" onSubmit={handleContactSubmit}>
                  <span className="px tag">SEND.MESSAGE</span>
                  <label className="px field">
                    &gt; YOUR.NAME
                    <input required name="name" placeholder="Your name" />
                  </label>
                  <label className="px field">
                    &gt; EMAIL.ADDRESS
                    <input required name="email" type="email" placeholder="you@example.com" />
                  </label>
                  <label className="px field">
                    &gt; MESSAGE
                    <textarea required name="message" rows={5} placeholder="Tell me about your project..." />
                  </label>
                  <label className="hidden-field" aria-hidden="true">
                    Leave this field empty
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                  <button type="submit" className="px btn primary" style={{ width: '100%' }} disabled={sending}>
                    {sending ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                  {formNotice && (
                    <p role="status" aria-live="polite" className={`body notice${formOk ? ' ok' : ''}`}>
                      {formNotice}
                    </p>
                  )}
                </form>
              </div>
            </section>

            <footer className="foot">
              <button type="button" className="px btn xs cy" onClick={() => scrollToSection('home')}>
                ↑ BACK TO TOP
              </button>
              <p className="px" style={{ fontSize: 8, color: 'rgba(0,212,255,.78)', margin: 0 }}>
                {portfolio.shortName} · BUILT WITH REACT + VITE
              </p>
              <p className="px" style={{ fontSize: 7.5, color: 'rgba(215,230,248,.52)', margin: 0 }}>
                © {new Date().getFullYear()} {portfolio.name}. ALL RIGHTS RESERVED.
              </p>
            </footer>
          </div>
        </main>
      </div>

      {intro !== 'done' && (
        <CallingCard onLeave={() => setIntro('leaving')} onDone={() => setIntro('done')} />
      )}
    </div>
  );
}
