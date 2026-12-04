import { getTopRated, getTopByGenre } from "../utils/showLists";

import ShowRow from "../components/ShowRow";
import { useShowsContext } from "../context/ShowsContext";
const GENRES = [
  "Drama",
  "Comedy",
  "Crime",
  "Action",
  "Thriller",
  "Science-Fiction",
  "Horror",
];
function HomePage() {
  const { loading, error, shows } = useShowsContext();
  if (loading) {
    return (
      <>
        <h1>Home</h1>
        <p>Loading shows... Sit back and enjoy.</p>
      </>
    );
  }
  if (error) {
    return (
      <>
        <h1>Home</h1>
        <p>Couldn't load shows: {error}</p>
      </>
    );
  }
  return (
    <>
      <h1>Home</h1>
      <ShowRow title="Top 10 shows" shows={getTopRated(shows)} />
      {GENRES.map((genre) => {
        return (
          <ShowRow
            key={genre}
            title={`Top 10 in ${genre}`}
            shows={getTopByGenre(shows, genre)}
            seeAllTo="/explore"
          />
        );
      })}
    </>
  );
}
export default HomePage;
