import logo from "./logo.svg";

function Header() {
  return (
    <header className="site-header" id="home">
      <div className="container header-inner">
        <a href="#home" aria-label="Little Lemon, back to top">
          <img className="logo" src={logo} alt="Little Lemon" />
        </a>
        <span className="header-note">Mediterranean flavors, always.</span>
      </div>
    </header>
  );
}

export default Header;
