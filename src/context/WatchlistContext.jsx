import useLocalStorage from "../hooks/useLocalStorage";
import { createContext, useContext } from "react";

const WatchlistContext = createContext(null); //create Context

//create provider for the watchlist.
export function WatchlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage("watchlist", []);
  function toggleWatchlist(id) {
    setIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => {
          return item !== id;
        });
      } else {
        return [...prev, id];
      }
    });
  }
  return (
    <WatchlistContext.Provider value={{ ids, toggleWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
}

//use Watchlist using the provider
export function useWatchlist() {
  const watchlist = useContext(WatchlistContext);

  if (watchlist === null) {
    throw new Error("useWatchlist must be inside WatchlistProvider.");
  }

  return watchlist;
}
