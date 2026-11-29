import {
  Link,
  NavLink,
  useSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import SearchBar from "./SearchBar";

import "./navbar.css";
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
    <>
      <nav className="navbar">
        <section className="left-side">
          <Link to="/" className="app-logo">
            ShowHub
          </Link>
        </section>
        <SearchBar value={query} onChange={handleSearch} />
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
