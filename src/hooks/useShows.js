import useFetch from "./useFetch";
import normalizeShow from "../utils/normalizeShow";
const SHOWS_URL = "https://api.tvmaze.com/shows?page=0";
function useShows() {
  const { data, loading, error } = useFetch(SHOWS_URL);
  const shows =
    data?.map((show) => {
      return normalizeShow(show);
    }) ?? [];
  return { shows, loading, error };
}

export default useShows;
