import "@mantine/core/styles.css";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Button } from "./Button";

const GAP = "--recursica_ui-kit_components_button_properties_icon-text-gap";

/** Distance in px between the icon's section and the label, with the gap token set to `gap`. */
function measure(gap: string, side: "left" | "right") {
  const container = document.createElement("div");
  // The theme CSS isn't loaded here; set the token the gap reads.
  container.style.setProperty(GAP, gap);
  document.body.appendChild(container);
  const root = createRoot(container);
  const icon = <svg width="16" height="16" />;
  flushSync(() =>
    root.render(
      <MantineProvider>
        {side === "left" ? (
          <Button icon={icon}>Label</Button>
        ) : (
          <Button rightSection={icon}>Label</Button>
        )}
      </MantineProvider>,
    ),
  );
  const section = container.querySelector(
    `[data-position="${side}"]`,
  ) as HTMLElement;
  const label = container.querySelector(".mantine-Button-label") as HTMLElement;
  const s = section.getBoundingClientRect();
  const l = label.getBoundingClientRect();
  const distance = Math.round(
    side === "left" ? l.left - s.right : s.left - l.right,
  );
  root.unmount();
  container.remove();
  return distance;
}

describe("Button icon-text-gap", () => {
  it("spaces a left icon from the label by the token", () => {
    expect(measure("8px", "left")).toBe(8);
    expect(measure("30px", "left")).toBe(30);
  });

  it("spaces a right icon from the label by the token", () => {
    expect(measure("8px", "right")).toBe(8);
    expect(measure("30px", "right")).toBe(30);
  });
});
