import "./SearchBar.css";
function SearchBar({ value, onChange }) {
  return (
    <section className="search-bar">
      {/* <label htmlFor="search-input" className="search-bar_label">
        Search here:{" "}
      </label> */}
      <input
        type="search"
        id="search-input"
        className="search-bar-input"
        value={value}
        aria-label="Search shows"
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search shows..."
      />

      {value !== "" && (
        <button
          type="button"
          id="search-bar-clear"
          onClick={() => onChange("")}
        >
          Clear
        </button>
      )}
    </section>
  );
}

export default SearchBar;
