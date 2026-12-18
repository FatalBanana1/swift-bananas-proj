import React from "react";
import { createRoot } from "react-dom/client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import configureStore from "./store";
import App from "./App";
import "./index.css";
import "./components/HomePage/HomePage.css";
import "./pages.css";
import fallbackAvatar from "./assets/yeti.png";

const store = configureStore();
document.addEventListener(
  "error",
  (event) => {
    const image = event.target;
    if (
      image instanceof HTMLImageElement &&
      image.classList.contains("avatar") &&
      !image.dataset.fallback
    ) {
      image.dataset.fallback = "true";
      image.src = fallbackAvatar;
    }
  },
  true
);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
