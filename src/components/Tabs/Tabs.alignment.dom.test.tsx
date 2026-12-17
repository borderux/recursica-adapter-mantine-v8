import "@mantine/core/styles.css";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Tabs } from "./Tabs";

const TOKEN = "--recursica_ui-kit_components_tabs-item_properties_";

/** Gap between the tab's content box and the start/end of the label's text, in px. */
function measure(alignment: "left" | "center" | "right") {
  const container = document.createElement("div");
  // The theme CSS isn't loaded here; set the tokens the tab layout reads.
  container.style.setProperty(`${TOKEN}tab-content-alignment`, alignment);
  container.style.setProperty(`${TOKEN}min-width`, "240px");
  container.style.setProperty(`${TOKEN}horizontal-padding`, "0px");
  container.style.setProperty(`${TOKEN}vertical-padding`, "0px");
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <MantineProvider>
        <Tabs orientation="vertical" defaultValue="color">
          <Tabs.List>
            <Tabs.Tab value="color">Color</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </MantineProvider>,
    ),
  );
  const tab = container.querySelector('[role="tab"]') as HTMLElement;
  const label = tab.querySelector('[class*="tabLabel"]') as HTMLElement;
  const range = document.createRange();
  range.selectNodeContents(label);
  const text = range.getBoundingClientRect();
  // Mantine draws the vertical indicator as a border on the tab, so measure inside it.
  const box = tab.getBoundingClientRect();
  const border = getComputedStyle(tab);
  const result = {
    start: Math.round(
      text.left - box.left - parseFloat(border.borderLeftWidth),
    ),
    end: Math.round(
      box.right - parseFloat(border.borderRightWidth) - text.right,
    ),
  };
  root.unmount();
  container.remove();
  return result;
}

describe("Tabs tab-content-alignment with a plain-text label", () => {
  it("puts the label at the start of the tab for left", () => {
    expect(measure("left").start).toBe(0);
  });

  it("puts the label at the end of the tab for right", () => {
    expect(measure("right").end).toBe(0);
  });

  it("centers the label for center", () => {
    const { start, end } = measure("center");
    expect(start).toBeGreaterThan(0);
    expect(Math.abs(start - end)).toBeLessThanOrEqual(1);
  });
});
