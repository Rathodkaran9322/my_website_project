import React from "react";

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
      "HTML, CSS, JavaScript, Python, C Language, DSA, OS, CN ani DBMS chi sampurna pustake.",
    icon: "bi-code-slash",
    image: book3
  },
  {
    title: "MPSC, UPSC & Govt Exams",
    description:
      "MPSC Rajyaseva Purva & Mukhya Pariksha, SSC CGL, IBPS PO/Clerk ani Railway exam guides.",
    icon: "bi-award",
    image: book2
  },
  {
    title: "Medical & Clinical Science",
    description:
      "Gray's Anatomy, Physiology, Biochemistry, Pharmacology ani Pathology reference books.",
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
    title: "Maharashtra MPSC Purva Pariksha Guide",
    subtitle: "Itihas, Bhugol, Rajyaghatana, Arthavyavastha & Chalu Ghadamodi",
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
    title: "MPSC Rajyaseva Mukhya Pariksha 2025-26",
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
              <small className="text-light">Books & Exam Guides</small>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <i className="bi bi-people-fill fs-2 text-warning d-block mb-1"></i>
              <h3 className="fw-bold text-warning mb-0">2,500+</h3>
              <small className="text-light">Happy Students & Readers</small>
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
              Our Story & Passion for Reading
            </h1>

            <p className="text-muted">
              <strong>Karan Book Store</strong> madhe tumche swagat ahe. Amchya
              kade Coding & IT Programming, MPSC / UPSC / SSC competitive exams,
              ani Medical reference books ekach thikani upalabdh ahet.
            </p>

            <p className="text-muted">
              Vidyarthi ani vachakanna yogya kimmatit, navin syllabus pramane
              pramanik pustake milavi ha amcha mukhya uddesh ahe.
            </p>

            <a href="#products" className="btn btn-primary px-4 py-2 fw-semibold">
              <i className="bi bi-bag-check-fill me-2"></i>
              Explore All Books
            </a>
          </div>
        </div>
      </section>

      {/* MISSION & VISION WITH COLORS */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 p-4 text-center info-card mission-card">
                <i className="bi bi-bullseye fs-1 text-primary mb-2"></i>
                <h2 className="fw-bold text-primary">Our Mission</h2>
                <p className="text-muted mb-0">
                  Pratyek vidyarthyala ani vachakala quality books, updated
                  exam guides, ani fast delivery yogya darat pradan karne.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 p-4 text-center info-card vision-card">
                <i className="bi bi-eye-fill fs-1 text-warning mb-2"></i>
                <h2 className="fw-bold text-warning">Our Vision</h2>
                <p className="text-muted mb-0">
                  Karan Book Store la vachakancha ani spardha pariksha
                  vidyarthyancha sarvat vishwasu book store banavne.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS / BOOKS SECTION */}
      <section className="container py-5" id="products">
        <div className="text-center mb-5">
          <span className="badge bg-primary px-3 py-2 mb-2">
            <i className="bi bi-bag-fill me-1"></i>Products
          </span>
          <h1 className="fw-bold mb-2">
            <i className="bi bi-journals me-2 text-success"></i>
            Popular Books & Exam Guides
          </h1>
          <p className="text-muted mb-0">
            Tumchya abhyas ani vachanasathi nivdak pustake
          </p>
        </div>

        <div className="row g-4">
          {featuredBooks.map((book, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="card border-0 shadow-sm h-100 book-card">
                <img
                  src={book.image}
                  className="card-img-top book-card-img"
                  alt={book.title}
                />
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-light text-primary border align-self-start mb-2">
                    <i className="bi bi-tag-fill me-1"></i>
                    {book.category}
                  </span>
                  <h5 className="card-title fw-bold mb-1">{book.title}</h5>
                  <p className="text-muted small mb-3">{book.subtitle}</p>
                  <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
                    <span className="fs-5 fw-bold text-success">{book.price}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm px-3"
                      onClick={() =>
                        alert(`"${book.title}" (${book.price}) cart madhe add zala ahe!`)
                      }
                    >
                      <i className="bi bi-cart-plus-fill me-1"></i>
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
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
                <h4 className="fw-bold">Genuine & Clear Print</h4>
                <p className="text-muted mb-0">
                  High-resolution print ani clear layouts vachanyasathi soppe.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100 info-card">
                <i className="bi bi-collection fs-1 text-primary mb-2"></i>
                <h4 className="fw-bold">All Subjects in One Place</h4>
                <p className="text-muted mb-0">
                  Coding, MPSC/UPSC, Medical ani general knowledge chi sarva pustake.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100 info-card">
                <i className="bi bi-headset fs-1 text-warning mb-2"></i>
                <h4 className="fw-bold">Student Friendly Support</h4>
                <p className="text-muted mb-0">
                  Konte hi pustak kinva batch order sathi tvarit madat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CATEGORIES */}
      <section className="container py-5" id="services">
        <div className="text-center mb-5">
          <span className="badge bg-success px-3 py-2 mb-2">
            <i className="bi bi-grid-fill me-1"></i>Services
          </span>
          <h1 className="fw-bold mb-2">Book Categories</h1>
          <p className="text-muted mb-0">Tumchya field nusar category nivda</p>
        </div>

        <div className="row g-4">
          {bookCategories.map((cat, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100 category-card">
                <img
                  src={cat.image}
                  className="card-img-top category-card-img"
                  alt={cat.title}
                />
                <div className="card-body text-center d-flex flex-column">
                  <i className={`bi ${cat.icon} fs-2 text-primary mb-2`}></i>
                  <h4 className="card-title fw-bold">{cat.title}</h4>
                  <p className="card-text text-muted">{cat.description}</p>
                  <a href="#products" className="btn btn-outline-primary mt-auto">
                    <i className="bi bi-arrow-right-circle-fill me-1"></i>
                    Explore Books
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION WITH SIDE MAP */}
      <section className="bg-light py-5" id="contact">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-warning text-dark px-3 py-2 mb-2">
              <i className="bi bi-telephone-fill me-1"></i>Contact
            </span>
            <h1 className="fw-bold mb-2">
              <i className="bi bi-envelope-paper-heart-fill me-2 text-primary"></i>
              Contact Us
            </h1>
            <p className="text-muted mb-0">
              Pustakachi mahiti kinva order sathi message pathva kinva map var location paha
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            {/* Left Side: Contact Form */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm p-4 h-100">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Dhanyawad! Tumcha message amhala milala ahe.");
                    e.target.reset();
                  }}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-person-fill me-1 text-primary"></i>Your Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-envelope-fill me-1 text-primary"></i>Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-book-fill me-1 text-primary"></i>Book Name / Subject
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter subject or book name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="bi bi-chat-left-text-fill me-1 text-primary"></i>Message
                    </label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your message..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                  >
                    <i className="bi bi-send-fill me-2"></i>
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Right Side: Location Map */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm p-3 h-100">
                <div className="d-flex align-items-center justify-content-between mb-2 px-1">
                  <span className="fw-bold text-dark">
                    <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                    Karan Book Store Location
                  </span>
                  <small className="text-muted">Ambad / Pune</small>
                </div>
                <iframe
                  title="Karan Book Store Location Map"
                  src="https://www.google.com/maps?q=Ambad,Jalna,Maharashtra&output=embed"
                  className="map-frame"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;