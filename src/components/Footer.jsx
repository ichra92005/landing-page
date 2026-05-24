export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/logo.png" alt="Orbit Logo" className="footer__logo" id="footer-logo" />
          <p className="footer__brand-desc">
            Our platform provides valuable insights for students and companies,
            guiding them through the ecosystem of the project world.
          </p>
        </div>
        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Contact &amp; About</h4>
            <ul className="footer__list">
              <li><a href="#">Contact</a></li>
              <li><a href="#">Book a demo</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Get a quote</a></li>
              <li><a href="#">Reviews</a></li>
              <li><a href="#">Team</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Technical</h4>
            <ul className="footer__list">
              <li><a href="#">Release Notes</a></li>
              <li><a href="#">Service Status</a></li>
              <li><a href="#">Sitemap</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Terms &amp; Conditions</h4>
            <ul className="footer__list">
              <li><a href="#">Terms &amp; Conditions</a></li>
              <li><a href="#">Developer Agreement</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
