import { useState, type ReactNode } from "react";
import { ArrowUpRight, Brand, CheckSeal, MenuIcon, ServiceIcon } from "./components/Brand";
import { BookingDialog } from "./components/BookingDialog";
import { zakhyDemoSite } from "./config";

function ButtonLink({ href, children, dark = false, onClick }: { href: string; children: ReactNode; dark?: boolean; onClick?: () => void }) {
  return <a href={href} onClick={onClick} className={`button ${dark ? "button--dark" : "button--light"}`}>{children}<ArrowUpRight /></a>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const openBooking = () => {
    setMenuOpen(false);
    setDialogOpen(true);
  };

  return (
    <main>
      <header className="site-header" id="home">
        <div className="nav-shell">
          <Brand />
          <nav id="mobile-navigation" className={`desktop-nav ${menuOpen ? "desktop-nav--open" : ""}`} aria-label="Main navigation">
            {zakhyDemoSite.navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
            <button className="mobile-book-link" type="button" onClick={openBooking}>Book a Call <ArrowUpRight /></button>
          </nav>
          <div className="nav-actions">
            <button className="nav-book" type="button" onClick={openBooking}>Book a Call <ArrowUpRight /></button>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle navigation"><MenuIcon open={menuOpen} /></button>
          </div>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="White luxury supercar in a white studio" />
        <div className="hero-overlay" />
        <div className="page-shell hero__content">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--hero">AI. AUTOMATION. GROWTH.</p>
            <h1 id="hero-title">AUTOMATE YOUR<br />CREATOR BUSINESS.</h1>
            <p className="hero-lead">Centralize your brand, products, bookings, audience, analytics, and automations in one AI-powered system.</p>
            <p className="hero-support">Zakhy Builds AI helps artists, rappers, podcasters, influencers, and creators build brands that run with less friction—and make more room for the work.</p>
            <div className="hero-actions">
              <button className="button button--dark" type="button" onClick={openBooking}>BOOK A CALL <ArrowUpRight /></button>
              <ButtonLink href="#services">VIEW SERVICES</ButtonLink>
            </div>
            <p className="proof-line"><CheckSeal /> <span>BUILT FOR <strong>CREATORS, INFLUENCERS & ARTISTS</strong></span></p>
          </div>
        </div>
      </section>

      <section className="services section" id="services" aria-labelledby="services-title">
        <div className="page-shell">
          <div className="section-intro section-intro--center">
            <p className="eyebrow eyebrow--lined">ALL-IN-ONE SYSTEMS THAT RUN <em>YOUR BRAND</em></p>
            <h2 id="services-title">POWERFUL AI SERVICES<br />FOR CREATOR BRANDS.</h2>
          </div>
          <div className="services-grid">
            {zakhyDemoSite.services.map((service) => (
              <article key={service.number} className="service-card">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__icon"><ServiceIcon name={service.icon} /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <div className="trust-strip" aria-label="Zakhy Builds AI benefits">
            <div><span className="trust-symbol">◇</span><p><strong>BUILT FOR CREATORS</strong><br /><span>Across music, media & more</span></p></div>
            <div><span className="trust-symbol">□</span><p><strong>SECURE & RELIABLE</strong><br /><span>Enterprise-grade architecture</span></p></div>
            <div><span className="trust-symbol">↗</span><p><strong>SCALE YOUR BRAND</strong><br /><span>Systems built to grow with you</span></p></div>
            <div><span className="trust-symbol">◌</span><p><strong>EXPERT SUPPORT</strong><br /><span>Real people, real strategy</span></p></div>
          </div>
        </div>
      </section>

      <section className="system-section section" id="automations" aria-labelledby="system-title">
        <div className="page-shell system-layout">
          <div className="system-heading">
            <p className="eyebrow">ONE SYSTEM. FULL CONTROL.</p>
            <h2 id="system-title">YOUR CREATOR<br />BUSINESS,<br /><em>CONNECTED.</em></h2>
          </div>
          <div className="system-copy">
            <p className="system-lead">Stop piecing together tools that do not talk to each other. We design the system behind the brand—from first inquiry to repeat fan.</p>
            <div className="system-list">
              {[["01", "OWN YOUR AUDIENCE", "Capture every fan, partner, and opportunity in one CRM."], ["02", "REMOVE THE REPETITION", "Keep your business moving with thoughtful AI automations."], ["03", "SEE WHAT IS WORKING", "Understand the content, channels, and offers that actually grow." ]].map(([number, label, description]) => <div className="system-item" key={number}><span>{number}</span><div><h3>{label}</h3><p>{description}</p></div></div>)}
            </div>
            <ButtonLink href="#contact" dark>EXPLORE THE SYSTEM</ButtonLink>
          </div>
        </div>
      </section>

      <section className="portfolio-section section" id="portfolio" aria-labelledby="portfolio-title">
        <div className="page-shell portfolio-grid">
          <div className="portfolio-copy">
            <p className="eyebrow">BUILT TO BE YOURS</p>
            <h2 id="portfolio-title">NOT A TEMPLATE.<br />A <em>PLATFORM.</em></h2>
            <p>Every creator has their own identity. Your website, automations, data, and customer experience should reflect it.</p>
            <ButtonLink href="#contact" dark>START YOUR BUILD</ButtonLink>
          </div>
          <div className="portfolio-card">
            <span className="portfolio-card__index">CREATOR OS / 01</span>
            <div className="portfolio-card__text"><span>YOUR</span><strong>BRAND<br />EVERYWHERE.</strong></div>
            <span className="portfolio-card__corner">ZB/AI</span>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="page-shell contact-inner">
          <div><p className="eyebrow eyebrow--light">READY WHEN YOU ARE</p><h2 id="contact-title">BUILD A BUSINESS<br />THAT <em>RUNS.</em></h2></div>
          <div className="contact-side"><p>Let’s turn your creator brand into a system that handles more—so you can create more.</p><button type="button" className="button button--white" onClick={openBooking}>BOOK A CALL <ArrowUpRight /></button></div>
        </div>
      </section>

      <footer className="site-footer" id="about">
        <div className="page-shell footer-inner"><Brand light /><p>© {new Date().getFullYear()} {zakhyDemoSite.brand.legalName}. Creator systems, built to scale.</p><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
      <BookingDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </main>
  );
}
