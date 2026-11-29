import React, { useState } from "react";
import book1 from "../assets/book1.jpeg";
import book2 from "../assets/book2.jpeg";
import book3 from "../assets/book3.jpeg";
import book4 from "../assets/book4.jpeg";
import book5 from "../assets/book5.jpeg";
import book6 from "../assets/book6.jpeg";
import "../assets/css/home.css";

const allBooks = [
  {
    id: 1,
    title: "Web & Coding Complete Set",
    subtitle: "HTML, CSS, JS, Python, C Language & English Grammar",
    price: "₹799",
    category: "Coding",
    image: book1
  },
  {
    id: 2,
    title: "Maharashtra MPSC Prelims Guide",
    subtitle: "History, Geography, Polity, Economy & Current Affairs",
    price: "₹649",
    category: "Exams",
    image: book2
  },
  {
    id: 3,
    title: "Computer Science Core Bundle",
    subtitle: "DSA, Operating System, Computer Networks, DBMS & ML",
    price: "₹899",
    category: "Coding",
    image: book3
  },
  {
    id: 4,
    title: "Medical Sciences Reference Pack",
    subtitle: "Anatomy, Physiology, Biochemistry, Pharmacology & Surgery",
    price: "₹1,299",
    category: "Medical",
    image: book4
  },
  {
    id: 5,
    title: "SSC CGL & Banking Exam Combo",
    subtitle: "SSC CGL Tier I & II, IBPS PO/Clerk, RRB NTPC & UPSC",
    price: "₹749",
    category: "Exams",
    image: book5
  },
  {
    id: 6,
    title: "MPSC Rajyaseva Mains Guide 2025-26",
    subtitle: "Updated Syllabus Guide + UPSC, Banking & SSC Reference",
    price: "₹699",
    category: "Exams",
    image: book6
  }
];

const categories = ["All", "Coding", "Exams", "Medical"];

function Product() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBooks =
    selectedCategory === "All"
      ? allBooks
      : allBooks.filter((book) => book.category === selectedCategory);

  return (
    <section className="container py-5">
      <div className="text-center mb-4">
        <span className="badge bg-warning text-dark px-3 py-2 mb-2">
          <i className="bi bi-bag-fill me-1"></i>Products
        </span>
        <h1 className="fw-bold mb-2">
          <i className="bi bi-journals me-2 text-primary"></i>
          Books &amp; Exam Sets
        </h1>
        <p className="text-muted mb-0">
          Filter by subject and select the books you need
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn ${
              selectedCategory === cat ? "btn-primary" : "btn-outline-primary"
            } px-4`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="row g-4">
        {filteredBooks.map((book) => (
          <div className="col-lg-4 col-md-6" key={book.id}>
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
                      alert(`"${book.title}" (${book.price}) has been selected!`)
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
  );
}

export default Product;