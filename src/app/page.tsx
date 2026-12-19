import Link from "next/link";

const divisions = [
  { number: "01", name: "ADX AI", descriptor: "Intelligence, automation & agents", copy: "Make business operations more connected, responsive and intelligent.", href: "/businesses/adx-ai", tag: "INTELLIGENCE" },
  { number: "02", name: "ADX Growth", descriptor: "Brand, visibility & demand", copy: "Build stronger brands and create meaningful connections with customers.", href: "/businesses/adx-growth", tag: "GROWTH" },
  { number: "03", name: "ADX Digital", descriptor: "Software, platforms & experiences", copy: "Turn business requirements into useful digital products and systems.", href: "/businesses/adx-digital", tag: "DIGITAL" },
  { number: "04", name: "ADX Nexus", descriptor: "Signage, fabrication & environments", copy: "Bring brands into the physical world through design and engineered execution.", href: "/businesses/adx-nexus", tag: "ENGINEERING" },
  { number: "05", name: "ADX Studios", descriptor: "Creative, spatial & visual design", copy: "Shape spaces and visual experiences with purpose and precision.", href: "/businesses/adx-studios", tag: "CREATIVE" },
];

const capabilities = ["Artificial intelligence & automation", "Brand strategy & marketing", "Websites, applications & software", "Signage, fabrication & CNC", "Interiors & creative production"];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="site-header__inner adx-container">
          <Link className="wordmark" href="/" aria-label="ADXverse home">ADX<span className="wordmark__accent">verse</span></Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/businesses">Businesses</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/insights">Insights</Link>
          </nav>
          <Link className="adx-button adx-button--primary adx-button--small" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero__art" aria-hidden="true">
          <div className="hero__glow" />
          <div className="hero__orbit hero__orbit--one" />
          <div className="hero__orbit hero__orbit--two" />
          <div className="hero__monolith"><span>ADX</span></div>
          <div className="hero__platform hero__platform--back" />
          <div className="hero__platform hero__platform--front" />
          <div className="hero__horizon" />
          <div className="hero__stars" />
        </div>
        <div className="adx-container hero__content">
          <p className="adx-eyebrow hero__eyebrow">A connected ecosystem of ideas and execution</p>
          <h1 className="hero__title">We build what<br /><em>moves business</em><br />forward.</h1>
          <p className="hero__copy">Technology. Creativity. Engineering.<br className="desktop-break" /> Connected to turn ambition into meaningful progress.</p>
          <div className="hero__actions">
            <Link className="adx-button adx-button--primary adx-button--large" href="/businesses">Explore our businesses <span aria-hidden="true">↗</span></Link>
            <Link className="adx-button adx-button--secondary adx-button--large" href="/contact">Start a conversation</Link>
          </div>
        </div>
        <div className="hero__side-note"><span>01 / 05</span><span>BUILDING IN MOTION</span></div>
        <a className="hero__scroll" href="#intro"><span /> Scroll to explore</a>
      </section>

      <section className="intro-section adx-container" id="intro">
        <div className="section-kicker"><span>01</span><span>THE ADXVERSE APPROACH</span></div>
        <div className="intro-section__grid">
          <h2 className="adx-heading-xl">Different disciplines.<br /><span>One connected vision.</span></h2>
          <div><p className="adx-body-lg">ADXverse brings together specialist capabilities across technology, creativity and engineering to help businesses solve real problems and build what comes next.</p><Link className="text-link" href="/about">Discover our approach <span>↗</span></Link></div>
        </div>
      </section>

      <section className="business-section">
        <div className="adx-container">
          <div className="section-heading-row"><div><p className="adx-eyebrow">02 / OUR BUSINESSES</p><h2 className="adx-heading-xl">Five divisions.<br /><span>One ecosystem.</span></h2></div><p className="adx-body section-heading-row__copy">Distinct areas of expertise, connected by a shared commitment to thoughtful solutions and dependable execution.</p></div>
          <div className="division-grid">
            {divisions.map((item) => <Link className="division-card" href={item.href} key={item.name}><div className="division-card__top"><span>{item.number} / {item.tag}</span><span className="division-card__arrow">↗</span></div><div className="division-card__orb" aria-hidden="true"><i /></div><div className="division-card__bottom"><h3>{item.name}</h3><p className="division-card__descriptor">{item.descriptor}</p><p>{item.copy}</p><span className="division-card__link">Explore division ↗</span></div></Link>)}
          </div>
        </div>
      </section>

      <section className="capability-section adx-container">
        <div className="section-kicker"><span>03</span><span>CONNECTED CAPABILITIES</span></div>
        <div className="capability-layout"><h2 className="adx-heading-xl">From the digital<br />to the <span>physical.</span></h2><div><p className="adx-body-lg">Whether the requirement is a smarter workflow, a stronger brand, a digital product or a physical environment, the right expertise can come together around the brief.</p><ul className="capability-list">{capabilities.map((capability, index) => <li key={capability}><span>0{index + 1}</span>{capability}<span>↗</span></li>)}</ul></div></div>
      </section>

      <section className="project-band">
        <div className="adx-container project-band__inner"><div><p className="adx-eyebrow">04 / WORK & THINKING</p><h2 className="adx-heading-xl">Ideas become<br /><span>real through action.</span></h2><p className="adx-body-lg">Explore selected work, practical insights and the thinking behind what we create.</p></div><div className="project-band__actions"><Link className="adx-button adx-button--primary" href="/projects">Explore projects ↗</Link><Link className="text-link" href="/insights">Read our insights ↗</Link></div><div className="project-band__index" aria-hidden="true">ADX / 2026</div></div>
      </section>

      <section className="contact-section adx-container"><p className="adx-eyebrow">05 / START SOMETHING</p><div className="contact-section__row"><h2 className="adx-heading-xl">Have a challenge<br />worth <span>solving?</span></h2><div><p className="adx-body-lg">Tell us what you are working towards. We’ll help you find the right place to begin.</p><Link className="adx-button adx-button--primary adx-button--large" href="/contact">Discuss your project ↗</Link></div></div></section>

      <footer className="site-footer"><div className="adx-container"><div className="site-footer__top"><Link className="wordmark" href="/">ADX<span className="wordmark__accent">verse</span></Link><p>Building businesses.<br />Creating technology. Scaling innovation.</p><Link className="text-link" href="/contact">Get in touch ↗</Link></div><div className="site-footer__bottom"><span>© {new Date().getFullYear()} ADXverse. All rights reserved.</span><span>Kolkata · India</span><Link href="/privacy">Privacy</Link></div></div></footer>
    </main>
  );
}
