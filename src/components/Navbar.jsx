import {
  Link,
  NavLink,
  useSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import SearchBar from "./SearchBar";

import "./navbar.css";
import ThemeToggle from "./ThemeToggle";
function NavBar() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const navigate = useNavigate();
  const { pathname } = useLocation();

  function handleSearch(text) {
    const url =
      text === "" ? "/explore" : `/explore?q=${encodeURIComponent(text)}`;
    navigate(url, { replace: pathname === "/explore" });
  }
  return (
    <nav className="navbar">
      <Link to="/" className="navbar_logo">
        ShowHub
      </Link>
      <SearchBar value={query} onChange={handleSearch} />
      <section className="navbar_links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <ThemeToggle />
      </section>
    </nav>
  );
}
export default NavBar;
