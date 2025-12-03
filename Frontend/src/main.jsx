import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* 2. Add this tag here */}
    <ToastContainer
      position="top-right"
      autoClose={3000}
      theme="dark" // Since your app is dark mode
    />
  </StrictMode>
);
