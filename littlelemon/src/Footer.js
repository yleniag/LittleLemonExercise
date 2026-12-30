import { Link } from "react-router-dom";
import logo from "./logo.svg";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <div>
          <img className="logo footer-logo" src={logo} alt="Little Lemon" />
          <p>A seat at the table for everyone.</p>
        </div>
        <div>
          <h2 id="footer-explore">Explore</h2>
          <nav aria-labelledby="footer-explore">
            <ul>
              <li>
                <Link to="/#menu">Menu</Link>
              </li>
              <li>
                <Link to="/#about">About</Link>
              </li>
              <li>
                <a href="#home">Back to top</a>
              </li>
              <li>
                <Link to="/booking">Reservations</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <h2>Contact</h2>
          <p>For information, contact us directly at the restaurant.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} Little Lemon
      </div>
    </footer>
  );
}

export default Footer;
