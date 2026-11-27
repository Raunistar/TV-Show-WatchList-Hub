import { Link, NavLink } from "react-router-dom";
import "./navbar.css";
function NavBar() {
  return (
    <>
      <nav className="navbar">
        <section className="left-side">
          <Link to="/" className="app-logo">
            ShowHub
          </Link>
        </section>
        <section className="right-side">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/explore">Explore</NavLink>
        </section>
      </nav>
    </>
  );
}
export default NavBar;
