import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app";

import "./styles.css";

const Fixtures = lazy(async () => {
  const module = await import("./fixtures");
  return { default: module.Fixtures };
});
const root = document.querySelector("#root");
if (!root) {
  throw new Error("Missing root element");
}
createRoot(root).render(
  <StrictMode>
    <Suspense fallback={<p>Loading…</p>}>
      {location.pathname === "/fixtures" ? <Fixtures /> : <App />}
    </Suspense>
  </StrictMode>
);
