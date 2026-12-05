import { useEffect, useState, type PointerEvent, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Crown,
  GraduationCap,
  Headphones,
  Heart,
  Instagram,
  Lightbulb,
  Mail,
  Menu,
  Music2,
  PersonStanding,
  Sparkles,
  Target,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import glacierWatercolor from "@/assets/glacier-watercolor.png.";
import munavvirPortrait from "@/assets/munavvir-portrait.png";
import {
  aboutHighlights,
  interests,
  journeyMilestones,
  personalQualities,
  portfolioProfile,
  portfolioSections,
  sportsAchievement,
} from "@/lib/portfolio-content";

const iconByName = {
  code: Code2,
  spark: Sparkles,
  target: Target,
  school: GraduationCap,
  leadership: Crown,
  study: GraduationCap,
  heart: Heart,
  curiosity: Lightbulb,
  discipline: Compass,
  book: BookOpen,
  music: Headphones,
  movement: PersonStanding,
  trophy: Trophy,
} satisfies Record<string, LucideIcon>;

type PortfolioIconName = keyof typeof iconByName;

function PortfolioIcon({ name, className }: { name: PortfolioIconName; className?: string }) {
  const Icon = iconByName[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.6} />;
}

function handleHeroParallax(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--portrait-x", `${x * -12}px`);
  event.currentTarget.style.setProperty("--portrait-y", `${y * -9}px`);
  event.currentTarget.style.setProperty("--orbit-x", `${x * 9}px`);
  event.currentTarget.style.setProperty("--orbit-y", `${y * 7}px`);
}

function resetHeroParallax(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--portrait-x", "0px");
  event.currentTarget.style.setProperty("--portrait-y", "0px");
  event.currentTarget.style.setProperty("--orbit-x", "0px");
  event.currentTarget.style.setProperty("--orbit-y", "0px");
}

function handleCardTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
  event.currentTarget.style.setProperty("--shine-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--shine-y", `${y * 100}%`);
}

function resetCardTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
  event.currentTarget.style.setProperty("--shine-x", "50%");
  event.currentTarget.style.setProperty("--shine-y", "50%");
}

function SectionHeading({
  eyebrow,
  title,
  detail,
  id,
}: {
  eyebrow: string;
  title: string;
  detail?: string;
  id?: string;
}) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow section-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {detail ? <p className="section-intro">{detail}</p> : null}
    </div>
  );
}

export function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formNotice, setFormNotice] = useState("");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const sections = portfolioSections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current?.target.id) setActiveSection(current.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setIsScrolled(window.scrollY > 24));
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormNotice(
      "This portfolio preview does not send messages. Your message has not been sent.",
    );
  };

  return (
    <main className="portfolio-page">
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="site-nav-wrap">
          <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label="Munavvir, home">
            <span className="brand-monogram" aria-hidden="true">
              M<span>V</span>
            </span>
            <span className="brand-copy">
              <span className="brand-name">MUNAVVIR</span>
              <span className="brand-tagline">Dream · Create · Inspire</span>
            </span>
          </a>

          <Button
            className="menu-toggle"
            variant="ghost"
            size="icon"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>

          <nav
            id="portfolio-navigation"
            className={`site-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {portfolioSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`nav-link${activeSection === section.id ? " is-active" : ""}`}
                aria-current={activeSection === section.id ? "location" : undefined}
                onClick={closeMenu}
              >
                {section.label}
              </a>
            ))}
            <Button asChild className="nav-connect" size="sm">
              <a href="#contact" onClick={closeMenu}>
                Let’s connect <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <section
        className="hero-section"
        id="home"
        aria-labelledby="hero-title"
        onPointerMove={handleHeroParallax}
        onPointerLeave={resetHeroParallax}
      >
        <div className="hero-art" aria-hidden="true">
          <img src={glacierWatercolor.url} alt="" fetchPriority="high" />
          <span className="hero-wash" />
        </div>
        <div className="hero-inner page-shell">
          <div className="hero-portrait reveal" aria-label="Portrait of Muhammed Munavvir">
            <span className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
            <span className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
            <span className="portrait-caption" aria-hidden="true">
              A story still unfolding
            </span>
            <img
              src={munavvirPortrait.url}
              alt="Muhammed Munavvir wearing a light blue patterned shirt"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow reveal">Personal portfolio</p>
            <h1 className="reveal" id="hero-title">
              <span className="hero-hello">Hello, I’m</span>
              <span className="hero-name">{portfolioProfile.displayName}</span>
            </h1>
            <p className="hero-introduction reveal">{portfolioProfile.introduction}</p>
            <div className="hero-actions reveal">
              <Button asChild size="lg" className="portfolio-cta portfolio-cta-primary">
                <a href="#journey">
                  Explore my journey <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="portfolio-cta portfolio-cta-outline">
                <a href="#about">About me</a>
              </Button>
            </div>
            <a
              className="hero-social-link reveal"
              href={portfolioProfile.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon-wrap">
                <Instagram aria-hidden="true" />
              </span>
              <span>Find me on Instagram</span>
              <ArrowUpRight aria-hidden="true" className="social-arrow" />
            </a>
          </div>
        </div>
        <a className="hero-scroll-cue" href="#about" aria-label="Scroll to About">
          <ArrowDownRight aria-hidden="true" />
        </a>
        <svg
          className="hero-wave"
          viewBox="0 0 1440 92"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 50C200 78 340 30 553 42c230 13 277 45 483 33 159-9 272-45 404-52v69H0V50Z" />
        </svg>
      </section>

      <section className="about-section section-band" id="about" aria-labelledby="about-title">
        <div className="page-shell">
          <SectionHeading eyebrow="A little context" title="A Little About Me" id="about-title" />
          <div className="about-layout">
            <div className="about-copy reveal">
              <p>{portfolioProfile.biography}</p>
              <p className="about-wordmark" aria-label="Munavvir">
                Munavvir<span aria-hidden="true">.</span>
              </p>
              <blockquote>
                <span className="quote-mark" aria-hidden="true">“</span>
                <p>{portfolioProfile.quote}</p>
              </blockquote>
            </div>
            <div className="highlight-grid">
              {aboutHighlights.map((item, index) => (
                <article
                  className="highlight-card reveal tilt-card"
                  key={item.title}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  onPointerMove={handleCardTilt}
                  onPointerLeave={resetCardTilt}
                >
                  <span className="card-icon-frame">
                    <PortfolioIcon name={item.icon} className="card-icon" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section section-band" id="journey" aria-labelledby="journey-title">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Learning, year by year"
            title="My Journey So Far"
            detail="Each chapter has helped shape a thoughtful, curious learner."
            id="journey-title"
          />
          <div className="journey-rail" aria-label="Education journey">
            {journeyMilestones.map((item, index) => (
              <article
                className="journey-step reveal tilt-card"
                key={item.title}
                style={{ transitionDelay: `${index * 100}ms` }}
                onPointerMove={handleCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <div className="journey-marker" aria-hidden="true">
                  <PortfolioIcon name={item.icon} />
                </div>
                <div className="journey-card">
                  <p className="eyebrow journey-eyebrow">{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="qualities-section section-band" aria-labelledby="qualities-title">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Beyond the classroom"
            title="Beyond the Classroom"
            detail="The qualities he values are part of the person he is becoming."
            id="qualities-title"
          />
          <div className="qualities-grid">
            {personalQualities.map((item, index) => (
              <article
                className="quality-card reveal tilt-card"
                key={item.title}
                style={{ transitionDelay: `${index * 65}ms` }}
                onPointerMove={handleCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <span className="quality-index">0{index + 1}</span>
                <PortfolioIcon name={item.icon} className="quality-icon" />
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="achievement-section section-band"
        id="achievements"
        aria-labelledby="achievement-title"
      >
        <div className="page-shell">
          <SectionHeading
            eyebrow="A proud moment"
            title="Milestones Worth Remembering"
            id="achievement-title"
          />
          <article
            className="achievement-panel reveal tilt-card"
            onPointerMove={handleCardTilt}
            onPointerLeave={resetCardTilt}
          >
            <div className="achievement-emblem" aria-hidden="true">
              <span className="achievement-ring" />
              <Trophy strokeWidth={1.25} />
            </div>
            <div className="achievement-copy">
              <p className="eyebrow achievement-level">{sportsAchievement.level}</p>
              <h3>{sportsAchievement.title}</h3>
              <p>{sportsAchievement.detail}</p>
            </div>
            <span className="achievement-corner" aria-hidden="true">✦</span>
          </article>
        </div>
      </section>

      <section className="interests-section section-band" id="interests" aria-labelledby="interests-title">
        <div className="page-shell">
          <SectionHeading
            eyebrow="Curiosity, in many forms"
            title="Things That Make Me, Me."
            detail="A few of the interests that keep the days full of new ideas."
            id="interests-title"
          />
          <div className="interests-grid">
            {interests.map((item, index) => (
              <article
                className="interest-card reveal tilt-card"
                key={item.title}
                style={{ transitionDelay: `${index * 55}ms` }}
                onPointerMove={handleCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <div className="interest-icon-frame">
                  <PortfolioIcon name={item.icon} className="interest-icon" />
                </div>
                <div>
                  <p className="interest-number">0{index + 1}</p>
                  <h3>{item.title}</h3>
                  <p className="interest-detail">{item.detail}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="interest-arrow" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-band" id="contact" aria-labelledby="contact-title">
        <div className="page-shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow reveal">A note, a thought, a hello</p>
            <h2 className="reveal" id="contact-title">Let’s Connect</h2>
            <p className="contact-intro reveal">
              Every conversation begins with curiosity. Feel free to connect.
            </p>
            <a
              className="contact-social reveal"
              href={portfolioProfile.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-social-icon"><Instagram aria-hidden="true" /></span>
              <span>
                <span className="contact-social-label">Instagram</span>
                <span className="contact-social-handle">@__munavvir.v.m__</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="contact-social-arrow" />
            </a>
          </div>

          <form className="contact-form reveal" onSubmit={submitContactForm}>
            <div className="form-heading">
              <span className="form-heading-icon"><Mail aria-hidden="true" /></span>
              <div>
                <h3>Send a note</h3>
                <p>Every field is required.</p>
              </div>
            </div>
            <label className="form-field">
              <span>Your name</span>
              <Input
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                required
              />
            </label>
            <label className="form-field">
              <span>Email address</span>
              <Input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
              />
            </label>
            <label className="form-field">
              <span>Message</span>
              <Textarea name="message" placeholder="Write your message…" rows={4} required />
            </label>
            <Button type="submit" size="lg" className="portfolio-cta portfolio-cta-primary form-submit">
              Preview message <ArrowRight aria-hidden="true" />
            </Button>
            <p className="form-disclaimer">
              This form is a preview and does not send messages.
            </p>
            {formNotice ? <p className="form-notice" role="status">{formNotice}</p> : null}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <a className="brand-lockup footer-brand" href="#home" aria-label="Munavvir, home">
            <span className="brand-monogram" aria-hidden="true">
              M<span>V</span>
            </span>
            <span className="brand-copy">
              <span className="brand-name">MUNAVVIR</span>
              <span className="brand-tagline">{portfolioProfile.tagline}</span>
            </span>
          </a>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {portfolioSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </nav>
          <a
            className="footer-instagram"
            href={portfolioProfile.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Munavvir on Instagram"
          >
            <Instagram aria-hidden="true" />
          </a>
        </div>
        <div className="page-shell footer-bottom">
          <p>© {new Date().getFullYear()} Muhammed Munavvir V.M.</p>
          <p>Made with curiosity <span aria-hidden="true">✦</span></p>
        </div>
      </footer>
    </main>
  );
}
