import "@mantine/core/styles.css";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Chip } from "./Chip";

const TOKEN = "--recursica_ui-kit_components_chip_properties_";

function mount(label: string) {
  const container = document.createElement("div");
  // The theme CSS isn't loaded here; set the sizing tokens the Chip reads.
  container.style.setProperty(`${TOKEN}min-width`, "48px");
  container.style.setProperty(`${TOKEN}max-width`, "200px");
  container.style.setProperty(`${TOKEN}horizontal-padding`, "8px");
  container.style.setProperty(`${TOKEN}vertical-padding`, "4px");
  container.style.setProperty(`${TOKEN}border-size`, "1px");
  container.style.setProperty(`${TOKEN}text_font-size`, "14px");
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <MantineProvider>
        <Chip>{label}</Chip>
      </MantineProvider>,
    ),
  );
  const chip = container.querySelector(
    '[data-recursica="chip"] label',
  ) as HTMLElement;
  // Measure the text itself, not its (flex-grown) span.
  const range = document.createRange();
  range.selectNodeContents(
    [...chip.querySelectorAll("span")].find(
      (s) => s.textContent === label && s.children.length === 0,
    )!,
  );
  return {
    chip: chip.getBoundingClientRect(),
    text: range.getBoundingClientRect(),
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

describe("Chip label alignment", () => {
  it.each(["v2", "Unselected"])("centers the label %s", (label) => {
    const { chip, text, done } = mount(label);
    const left = text.left - chip.left;
    const right = chip.right - text.right;
    expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
    done();
  });

  it("stretches a short label's chip to min-width", () => {
    const { chip, done } = mount("v2");
    expect(chip.width).toBe(48);
    done();
  });
});
