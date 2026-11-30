import { Link } from "react-router-dom";
import aboutimg from "../assets/aboutimg.jpeg";
import "../assets/css/home.css";

function About() {
  return (
    <>
      {/* ABOUT HERO / STORY */}
      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src={aboutimg}
              className="img-fluid rounded-3 shadow about-img"
              alt="About Karan Book Store"
            />
          </div>

          <div className="col-md-6">
            <span className="badge bg-warning text-dark px-3 py-2 mb-2">
              <i className="bi bi-info-circle-fill me-1"></i>About Us
            </span>
            <h1 className="fw-bold mb-3">
              <i className="bi bi-book-half me-2 text-primary"></i>
              Karan Book Store
            </h1>
            <p className="text-muted">
              Welcome to <strong>Karan Book Store</strong>. Our goal is to provide
              students and readers with reliable books across Coding &amp; IT
              Programming, MPSC, UPSC, SSC, Banking exams, and Medical
              sciences all in one place.
            </p>
            <p className="text-muted">
              Updated syllabus editions, clear print quality, and fair pricing
              make us a trusted choice for learners and exam aspirants.
            </p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <Link to="/product" className="btn btn-primary px-4 py-2 fw-semibold">
                <i className="bi bi-bag-check-fill me-2"></i>
                Explore Books
              </Link>
              <Link to="/contact" className="btn btn-outline-secondary px-4 py-2 fw-semibold">
                <i className="bi bi-telephone-fill me-2"></i>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 p-4 text-center info-card mission-card">
                <i className="bi bi-bullseye fs-1 text-primary mb-2"></i>
                <h2 className="fw-bold text-primary">Our Mission</h2>
                <p className="text-muted mb-0">
                  To deliver genuine books, updated exam guides, and dependable
                  service at student-friendly prices.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 p-4 text-center info-card vision-card">
                <i className="bi bi-eye-fill fs-1 text-warning mb-2"></i>
                <h2 className="fw-bold text-warning">Our Vision</h2>
                <p className="text-muted mb-0">
                  To make Karan Book Store the most trusted bookstore for
                  readers, students, and competitive exam aspirants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Karan Book Store?</h2>
          <p className="text-muted mb-0">Key highlights of our store</p>
        </div>

        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 info-card">
              <i className="bi bi-shield-check fs-1 text-success mb-2"></i>
              <h4 className="fw-bold">Genuine Editions</h4>
              <p className="text-muted mb-0">
                Authentic and latest syllabus books with crisp, easy-to-read pages.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 info-card">
              <i className="bi bi-collection fs-1 text-primary mb-2"></i>
              <h4 className="fw-bold">All Subjects in One Place</h4>
              <p className="text-muted mb-0">
                Programming, MPSC/UPSC, Medical, and general reference titles.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 info-card">
              <i className="bi bi-headset fs-1 text-warning mb-2"></i>
              <h4 className="fw-bold">Student Support</h4>
              <p className="text-muted mb-0">
                Helpful guidance for individual titles, bundles, and exam requests.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;