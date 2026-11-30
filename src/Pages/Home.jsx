import slider1 from "../assets/slider1.jpeg";
import slider2 from "../assets/slider2.jpeg";
import slider3 from "../assets/slider3.jpeg";
import aboutimg from "../assets/aboutimg.jpeg";

import "../assets/css/home.css";

import book1 from "../assets/book1.jpeg";
import book2 from "../assets/book2.jpeg";
import book3 from "../assets/book3.jpeg";
import book4 from "../assets/book4.jpeg";
import book5 from "../assets/book5.jpeg";
import book6 from "../assets/book6.jpeg";

const bookCategories = [
  {
    title: "Coding & IT Programming",
    description:
      "Complete books for HTML, CSS, JavaScript, Python, C Language, DSA, OS, CN, and DBMS.",
    icon: "bi-code-slash",
    image: book3
  },
  {
    title: "MPSC, UPSC & Govt Exams",
    description:
      "Preparation guides for MPSC Prelims & Mains, SSC CGL, IBPS PO/Clerk, and Railway exams.",
    icon: "bi-award",
    image: book2
  },
  {
    title: "Medical & Clinical Science",
    description:
      "Reference books for Anatomy, Physiology, Biochemistry, Pharmacology, and Pathology.",
    icon: "bi-heart-pulse",
    image: book4
  }
];

const featuredBooks = [
  {
    title: "Web & Coding Complete Set",
    subtitle: "HTML, CSS, JS, Python, C Language & English Grammar",
    price: "₹799",
    category: "Programming",
    image: book1
  },
  {
    title: "Maharashtra MPSC Prelims Guide",
    subtitle: "History, Geography, Polity, Economy & Current Affairs",
    price: "₹649",
    category: "MPSC Prelims",
    image: book2
  },
  {
    title: "Computer Science Core Bundle",
    subtitle: "DSA, Operating System, Computer Networks, DBMS & ML",
    price: "₹899",
    category: "Computer Science",
    image: book3
  },
  {
    title: "Medical Sciences Reference Pack",
    subtitle: "Anatomy, Physiology, Biochemistry, Pharmacology & Surgery",
    price: "₹1,299",
    category: "Medical",
    image: book4
  },
  {
    title: "SSC CGL & Banking Exam Combo",
    subtitle: "SSC CGL Tier I & II, IBPS PO/Clerk, RRB NTPC & UPSC",
    price: "₹749",
    category: "Central Govt Exams",
    image: book5
  },
  {
    title: "MPSC Rajyaseva Mains Guide 2025-26",
    subtitle: "Latest Syllabus Guide + UPSC, Banking & SSC Reference",
    price: "₹699",
    category: "MPSC Mains",
    image: book6
  }
];

function Home() {
  return (
    <>
      {/* HOME SLIDER */}
      <div
        id="home"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3500"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#home"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#home"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#home"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src={slider1}
              className="d-block w-100 slider-img"
              alt="Welcome to Karan Book Store"
            />
          </div>

          <div className="carousel-item">
            <img
              src={slider2}
              className="d-block w-100 slider-img"
              alt="Karan Book Store Success Through Stories"
            />
          </div>

          <div className="carousel-item">
            <img
              src={slider3}
              className="d-block w-100 slider-img"
              alt="Karan Book Store A World of Stories"
            />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#home"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#home"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* STATS BAR */}
      <section className="bg-dark text-white py-4">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-3 mb-md-0">
              <i className="bi bi-house-door-fill fs-2 text-warning d-block mb-1"></i>
              <h3 className="fw-bold text-warning mb-0">5,000+</h3>
              <small className="text-light">Books &amp; Exam Guides</small>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <i className="bi bi-people-fill fs-2 text-warning d-block mb-1"></i>
              <h3 className="fw-bold text-warning mb-0">2,500+</h3>
              <small className="text-light">Happy Students &amp; Readers</small>
            </div>
            <div className="col-md-4">
              <i className="bi bi-patch-check-fill fs-2 text-warning d-block mb-1"></i>
              <h3 className="fw-bold text-warning mb-0">100%</h3>
              <small className="text-light">Latest Syllabus Editions</small>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="container py-5" id="about">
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
              <i className="bi bi-info-circle-fill me-1"></i>About Karan Book Store
            </span>
            <h1 className="fw-bold mb-3">
              <i className="bi bi-book-half me-2 text-primary"></i>
              Our Story &amp; Passion for Reading
            </h1>

            <p className="text-muted">
              Welcome to <strong>Karan Book Store</strong>. We bring together Coding &amp;
              IT Programming, MPSC, UPSC, SSC competitive exam guides, and Medical
              reference books in one convenient place.
            </p>

            <p className="text-muted">
              Our mission is to help students and readers access genuine, updated
              syllabus books at fair prices.
            </p>

            <a href="#products" className="btn btn-primary px-4 py-2 fw-semibold">
              <i className="bi bi-bag-check-fill me-2"></i>
              Explore All Books
            </a>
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
                  Provide quality books, updated exam guides, and prompt service
                  at student-friendly prices.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 p-4 text-center info-card vision-card">
                <i className="bi bi-eye-fill fs-1 text-warning mb-2"></i>
                <h2 className="fw-bold text-warning">Our Vision</h2>
                <p className="text-muted mb-0">
                  Make Karan Book Store the most trusted bookstore for readers and
                  competitive exam aspirants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

  

      {/* WHY CHOOSE US */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Choose Karan Book Store?</h2>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100 info-card">
                <i className="bi bi-shield-check fs-1 text-success mb-2"></i>
                <h4 className="fw-bold">Genuine &amp; Clear Print</h4>
                <p className="text-muted mb-0">
                  Crisp print quality and clean layouts for comfortable reading.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100 info-card">
                <i className="bi bi-collection fs-1 text-primary mb-2"></i>
                <h4 className="fw-bold">All Subjects in One Place</h4>
                <p className="text-muted mb-0">
                  Coding, MPSC/UPSC, Medical, and general reference books.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100 info-card">
                <i className="bi bi-headset fs-1 text-warning mb-2"></i>
                <h4 className="fw-bold">Student Friendly Support</h4>
                <p className="text-muted mb-0">
                  Quick help for single book inquiries or batch orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CATEGORIES */}
  

    </>
  );
}

export default Home;