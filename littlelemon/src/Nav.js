import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="container nav-list">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/#menu">Menu</Link>
        </li>
        <li>
          <Link to="/#about">About</Link>
        </li>
        <li>
          <Link to="/booking">Reservations</Link>
        </li>
        <li>
          <Link to="#contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
