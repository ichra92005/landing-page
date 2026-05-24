export default function HeroTop() {
  return (
    <section className="hero-top" id="hero-top">
      <div className="hero-top__glow"></div>
      <div className="container hero-top__inner">
        <span className="badge" id="opportunity-badge">OPPORTUNITY</span>
        <h2 className="hero-top__title">
          Connecting top student talent<br />with visionary companies
        </h2>
        <p className="hero-top__subtitle">
          Join us on an extensive exploration as we explore the complex and dynamic world of
          <br />project-based learning and corporate recruitment.
        </p>

        <div className="feature-cards" id="feature-cards">
          <div className="feature-card">
            <div className="feature-card__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            </div>
            <h3 className="feature-card__title">Student App</h3>
            <p className="feature-card__desc">This comprehensive application allows students to track project progress on the go.</p>
          </div>
          <div className="feature-card">
            <div className="feature-card__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l2 2 4-4" />
              </svg>
            </div>
            <h3 className="feature-card__title">Company Plus</h3>
            <p className="feature-card__desc">Company Plus is the latest addition for enterprise level project management.</p>
          </div>
          <div className="feature-card">
            <div className="feature-card__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3 className="feature-card__title">Instant Match</h3>
            <p className="feature-card__desc">With intuitive multi-skill support, find the perfect match instantly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
