import ShowGrid from "../components/ShowGrid";
import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";

import useShows from "../hooks/useShows";
function ExplorePage() {
  const [query, setQuery] = useState("");
  const { shows, loading, error } = useShows();

  useEffect(() => {
    document.title = query.trim()
      ? `Searching "${query.trim()}" · TV Show Watchlist Hub`
      : "TV Show Watchlist Hub";
  }, [query]);
  const search = query.trim().toLowerCase();
  const visibleShows = shows.filter((show) =>
    show.title.toLowerCase().includes(search),
  );
  if (loading) {
    return (
      <>
        <h1>Explore</h1>
        <p>Loading shows... Sit back and enjoy.</p>
      </>
    );
  }
  if (error) {
    return (
      <>
        <h1>Explore</h1>
        <p>Couldn't load shows : {error}</p>
      </>
    );
  }
  return (
    <>
      <h1>Explore</h1>
      <SearchBar value={query} onChange={setQuery} />
      <p>
        {search === ""
          ? `Showing all ${visibleShows.length} shows out of ${shows.length}`
          : `Showing ${visibleShows.length} of ${shows.length} shows`}
      </p>
      <ShowGrid
        shows={visibleShows}
        emptyMessage={`No shows match "${query.trim()}"`}
      />
    </>
  );
}
export default ExplorePage;
