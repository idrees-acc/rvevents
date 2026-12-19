// Build-time only: scripts/prerender.mjs renders each route to HTML so content (and the LCP image) paints before JS loads.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <Router ssrPath={path}>
        <App />
      </Router>
    </StrictMode>,
  );
