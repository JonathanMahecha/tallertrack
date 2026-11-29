import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { OrdenesProvider } from "./context/OrdenesContext.jsx";
import App from "./App.jsx";
import "./styles.css";

// BrowserRouter habilita la navegación; OrdenesProvider comparte el estado global con toda la app
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <OrdenesProvider>
        <App />
      </OrdenesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
