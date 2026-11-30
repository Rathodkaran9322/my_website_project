import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer mt-5">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <h4 className="footer-brand">Karan Book Store</h4>
            <p className="footer-text">
              Coding & IT reference books, MPSC, UPSC, Banking guides, and
              updated academic editions for students and readers.
            </p>
            <div className="footer-socials d-flex gap-3 mt-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="footer-icon-link"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="footer-icon-link"
              >
                <i className="bi bi-youtube"></i>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="footer-icon-link"
              >
                <i className="bi bi-github"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/service">Services</Link>
              </li>
              <li>
                <Link to="/product">Products</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="footer-heading">Categories</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/product">Coding & IT Books</Link>
              </li>
              <li>
                <Link to="/product">MPSC & UPSC Guides</Link>
              </li>
              <li>
                <Link to="/product">Exam Preparation Sets</Link>
              </li>
              <li>
                <Link to="/product">Academic Editions</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="footer-heading">Contact Info</h6>
            <ul className="list-unstyled footer-contact">
              <li>
                <i className="bi bi-geo-alt-fill me-2"></i>
                Ambad, Dist. Jalna, Maharashtra
              </li>
              <li>
                <i className="bi bi-envelope-fill me-2"></i>
                karanbookstore@example.com
              </li>
              <li>
                <i className="bi bi-clock-fill me-2"></i>
                Mon - Sat: 9:00 AM - 8:00 PM
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom py-3">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <p className="mb-0 small">
            © 2026 Karan Book Store. All rights reserved.
          </p>
          <p className="mb-0 small">
            Built with React & Bootstrap
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;