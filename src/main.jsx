import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import VercelAnalytics from "./components/VercelAnalytics.jsx";
import { MotionProvider } from "./context/MotionContext.jsx";

import "aos/dist/aos.css";
import "./styles/reset.css";
import "./styles/menu.css";
import "./styles/styles.css";
import "./styles/animations.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionProvider>
      <BrowserRouter>
        <App />
        <VercelAnalytics />
      </BrowserRouter>
    </MotionProvider>
  </StrictMode>
);
