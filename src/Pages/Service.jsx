import { Link } from "react-router-dom";
import book1 from "../assets/book1.jpeg";
import book2 from "../assets/book2.jpeg";
import book3 from "../assets/book3.jpeg";
import book4 from "../assets/book4.jpeg";
import "../assets/css/home.css";

const servicesList = [
  {
    title: "Coding & IT Reference Books",
    description:
      "Complete books and guides for HTML, CSS, JavaScript, React, Python, C, DSA, OS, CN, and DBMS.",
    icon: "bi-code-slash",
    image: book3
  },
  {
    title: "MPSC, UPSC & Govt Exam Guides",
    description:
      "Preparation guides and reference books for MPSC Rajyaseva, Combine, SSC CGL, IBPS, and Railways.",
    icon: "bi-award",
    image: book2
  },
  {
    title: "Medical & Clinical Books",
    description:
      "Core reference books covering Anatomy, Physiology, Biochemistry, Pharmacology, and Pathology.",
    icon: "bi-heart-pulse",
    image: book4
  },
  {
    title: "Bulk & Study Group Orders",
    description:
      "Easy ordering support for coaching batches, reading rooms, and student study groups.",
    icon: "bi-box-seam-fill",
    image: book1
  }
];

function Service() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="badge bg-success px-3 py-2 mb-2">
          <i className="bi bi-grid-fill me-1"></i>Services
        </span>
        <h1 className="fw-bold mb-2">Categories &amp; Services</h1>
        <p className="text-muted mb-0">
          Choose books and support tailored to your study goals
        </p>
      </div>

      <div className="row g-4">
        {servicesList.map((service, index) => (
          <div className="col-lg-6" key={index}>
            <div className="card border-0 shadow-sm h-100 category-card">
              <img
                src={service.image}
                className="card-img-top category-card-img"
                alt={service.title}
              />
              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-2">
                  <i className={`bi ${service.icon} fs-3 text-success me-2`}></i>
                  <h4 className="card-title fw-bold mb-0">{service.title}</h4>
                </div>
                <p className="card-text text-muted mb-4">{service.description}</p>
                <div className="mt-auto d-flex gap-2">
                  <Link to="/product" className="btn btn-success">
                    <i className="bi bi-bag-fill me-1"></i>
                    Browse Books
                  </Link>
                  <Link to="/contact" className="btn btn-outline-secondary">
                    <i className="bi bi-chat-dots-fill me-1"></i>
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Service;