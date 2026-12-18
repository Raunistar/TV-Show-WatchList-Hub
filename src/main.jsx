import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ShowsProvider } from "./context/ShowsContext.jsx";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { WatchlistProvider } from "./context/WatchlistContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ShowsProvider>
        <WatchlistProvider>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </WatchlistProvider>
      </ShowsProvider>
    </BrowserRouter>
  </StrictMode>,
);
