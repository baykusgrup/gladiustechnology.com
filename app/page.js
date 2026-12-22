import Header from "../components/Header";
import Hero from "../components/Hero";
import Icon from "../components/Icon";
import {
  site,
  whatWeDo,
  aboutParagraphs,
  aboutList,
  digitalServices,
  segments,
  webPortfolio,
} from "../lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* What We Do */}
        <section className="section" id="wwd">
          <div className="container">
            <h2 className="section-title">What We Do</h2>
            <p className="wwd-intro">{site.name}</p>
            <div className="wwd-grid">
              {whatWeDo.map((item) => (
                <div className="wwd-card" key={item.title}>
                  <div className="wwd-icon">
                    <Icon name={item.icon} />
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us */}
        <section className="section section-alt" id="about">
          <div className="container">
            <h2 className="section-title">About Us</h2>
            <div className="about-grid" style={{ marginTop: 48 }}>
              <div className="about-text">
                {aboutParagraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              <ul className="about-list">
                {aboutList.map((item) => (
                  <li key={item.highlight}>
                    CREATIVE <span className="hl">{item.highlight}</span>{" "}
                    {item.rest}
                  </li>
                ))}
                <li className="more">AND MORE AS YOU CAN IMAGINE...</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Digital Services */}
        <section className="section" id="digital">
          <div className="container">
            <h2 className="section-title">Digital Services for Your Company</h2>
            <p className="section-sub">
              For our projects,{" "}
              <a href="#web-portfolio">click here</a>
            </p>
            <div className="digital-grid">
              {digitalServices.map((item) => (
                <div className="digital-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a
                    className="card-link"
                    href={item.link.href}
                    {...(item.link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.link.text} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Segments */}
        <section className="section section-alt" id="segments">
          <div className="container">
            <h2 className="section-title">Business Segment</h2>
            <p className="section-sub">
              Our solutions from biometric security to mobile technologies.
            </p>
            <div className="portfolio-grid">
              {segments.map((item) => (
                <div className="portfolio-card" key={item.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="overlay">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Web Portfolio */}
        <section className="section" id="web-portfolio">
          <div className="container">
            <h2 className="section-title">Web Portfolio</h2>
            <p className="section-sub">
              A selection of websites and digital platforms we have designed
              and developed.
            </p>
            <div className="portfolio-grid">
              {webPortfolio.map((item) => (
                <a
                  className="web-card"
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="shot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="meta">
                    <h3>{item.title}</h3>
                    <span className="go">↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact" id="contact">
          <div className="container">
            <h2>Interested in working with us?</h2>
            <p>
              We are ready to share our experience with you, if you want to
              make your dream real.
            </p>
            <a className="btn" href={`mailto:${site.email}`}>
              Contact With Us
            </a>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#top" className="footer-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-white.png" alt="Gladius Technology" />
              </a>
              <p>{site.address}</p>
              <p>
                Email:{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            <div>
              <p>VAT Number: {site.vat}</p>
              <p>IBAN: {site.iban}</p>
              <p>BIC/SWIFT: {site.bic}</p>
            </div>
          </div>
          <div className="footer-bottom">
            Copyright © {new Date().getFullYear()} {site.name}
          </div>
        </div>
      </footer>
    </>
  );
}
