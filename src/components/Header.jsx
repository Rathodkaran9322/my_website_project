import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="sticky-top shadow-sm">
            <nav className="navbar navbar-expand-md navbar-light bg-white py-2">
                <div className="container">
                    <NavLink to="/" end className="navbar-brand fw-bold fs-4 brand-logo-link">
                        <i className="bi bi-book-half me-2 text-warning"></i>
                        Karan Book Store
                    </NavLink>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarDrawer"
                        aria-controls="navbarDrawer"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarDrawer">
                        <ul className="navbar-nav ms-auto gap-md-2 align-items-md-center">
                            <li className="nav-item">
                                <NavLink to="/" end className="nav-link nav-link-colored nav-home">
                                    <i className="bi bi-house-door-fill me-1"></i>
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/about" className="nav-link nav-link-colored nav-about">
                                    <i className="bi bi-info-circle-fill me-1"></i>
                                    About Us
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/service" className="nav-link nav-link-colored nav-services">
                                    <i className="bi bi-grid-fill me-1"></i>
                                    Services
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/product" className="nav-link nav-link-colored nav-products">
                                    <i className="bi bi-bag-fill me-1"></i>
                                    Products
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/contact" className="nav-link nav-link-colored nav-contact">
                                    <i className="bi bi-telephone-fill me-1"></i>
                                    Contact Us
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;