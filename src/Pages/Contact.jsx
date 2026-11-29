import React from "react";
import "../assets/css/home.css";

function Contact() {
  return (
    <section className="bg-light py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-danger px-3 py-2 mb-2">
            <i className="bi bi-telephone-fill me-1"></i>Contact
          </span>
          <h1 className="fw-bold mb-2">
            <i className="bi bi-envelope-paper-heart-fill me-2 text-primary"></i>
            Contact Us
          </h1>
          <p className="text-muted mb-0">
            Send a message for book inquiries or orders, or check our location on the map
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Side: Contact Form */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm p-4 h-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your message has been received.");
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
                <small className="text-muted">Ambad, Jalna</small>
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
  );
}

export default Contact;