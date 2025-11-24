// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import store from "./store";

// Import Bootstrap (CSS)
import "bootstrap/dist/css/bootstrap.min.css";
// Ton CSS perso
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Provider Redux pour rendre le store dispo partout */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
