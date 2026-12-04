import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ShowsProvider } from "./context/ShowsContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ShowsProvider>
        <App />
      </ShowsProvider>
    </BrowserRouter>
  </StrictMode>,
);
