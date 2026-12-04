import useShows from "../hooks/useShows";
import { createContext, useContext } from "react";

const ShowsContext = createContext(null);

export function ShowsProvider({ children }) {
  const values = useShows();
  return (
    <ShowsContext.Provider value={values}>{children}</ShowsContext.Provider>
  );
}

export function useShowsContext(){
  const value = useContext(ShowsContext);
  if (value === null) {
    throw new Error("useShowsContext must be inside ShowsProvider.");
  }
  return value;
}
