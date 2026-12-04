import ShowGrid from "../components/ShowGrid";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { useShowsContext } from "../context/ShowsContext";
function ExplorePage() {
  const { shows, loading, error } = useShowsContext();

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const search = query.trim().toLowerCase();

  useEffect(() => {
    document.title = query.trim()
      ? `Searching "${query.trim()}" · TV Show Watchlist Hub`
      : "TV Show Watchlist Hub";
  }, [query]);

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
        <p>Couldn't load shows: {error}</p>
      </>
    );
  }

  return (
    <>
      <h1>Explore</h1>

      <p>
        {search === ""
          ? `Showing all ${shows.length} shows`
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
