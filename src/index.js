import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./index.css";      // default global
import "./css/style.css";  // your custom site styles

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
