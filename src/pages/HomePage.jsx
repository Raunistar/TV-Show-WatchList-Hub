import { getTopRated, getTopByGenre } from "../utils/showLists";
import useShows from "../hooks/useShows";
import ShowRow from "../components/ShowRow";
function HomePage() {
  const { shows } = useShows();

  return (
    <>
      <h1>Home</h1>

      <ShowRow title="Top 10 shows" shows={getTopRated(shows)} />
    </>
  );
}
export default HomePage;
