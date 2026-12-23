import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { Theme } from "@astryxdesign/core/theme";
import { StrictMode, useState } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";

import "../themes/m3e/m3e.css";
import "../components/m3-components.css";
import "./gallery.css";
import { m3eTheme } from "../themes/m3e/m3e.js";
import { Buttons, Groups, Sliders, Switches, Toggles } from "./sections";

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);

const Gallery = (): ReactNode => {
  const [isDark, setIsDark] = useState(false);
  return (
    <Theme mode={isDark ? "dark" : "light"} theme={m3eTheme}>
      <main>
        <header>
          <h1>astryx-m3e</h1>
          <label>
            <input
              checked={isDark}
              onChange={(event) => setIsDark(event.target.checked)}
              type="checkbox"
            />
            Dark
          </label>
        </header>
        <Section title="Buttons">
          <Buttons />
        </Section>
        <Section title="Toggle buttons">
          <Toggles />
        </Section>
        <Section title="Button groups">
          <Groups />
        </Section>
        <Section title="Switches">
          <Switches />
        </Section>
        <Section title="Sliders">
          <Sliders />
        </Section>
      </main>
    </Theme>
  );
};

const root = document.querySelector("#root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Gallery />
    </StrictMode>
  );
}
