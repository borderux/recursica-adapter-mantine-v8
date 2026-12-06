import "@mantine/core/styles.css";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Switch } from "./Switch";

const TOKEN = "--recursica_ui-kit_components_switch_properties_";

function mount(checked: boolean) {
  const container = document.createElement("div");
  // The theme CSS isn't loaded here; set the sizing tokens the Switch reads.
  container.style.setProperty(`${TOKEN}thumb-width`, "20px");
  container.style.setProperty(`${TOKEN}thumb-height`, "20px");
  container.style.setProperty(`${TOKEN}track-width`, "48px");
  container.style.setProperty(`${TOKEN}track-inner-padding`, "2px");
  container.style.setProperty(`${TOKEN}thumb-icon-size`, "16px");
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <MantineProvider>
        <Switch label="Wi-Fi" defaultChecked={checked} />
      </MantineProvider>,
    ),
  );
  const thumb = container.querySelector(
    '[data-recursica="switch"] [class*="thumb"]:not([class*="Icon"])',
  ) as HTMLElement;
  const icons = [...thumb.querySelectorAll("svg")];
  const visible = icons.filter((i) => getComputedStyle(i).display !== "none");
  return {
    thumb,
    icons,
    visible,
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

describe("Switch motion and thumb icon", () => {
  it("leaves Mantine's thumb transition in place so the thumb slides", () => {
    const { thumb, done } = mount(false);
    expect(getComputedStyle(thumb).transitionProperty).toContain(
      "inset-inline-start",
    );
    done();
  });

  it("swaps the thumb icons without an animation of its own", () => {
    const off = mount(false);
    expect(off.visible).toHaveLength(1);
    off.icons.forEach((icon) => {
      expect(getComputedStyle(icon).transitionDuration).toBe("0s");
    });
    const offPath = off.visible[0].innerHTML;
    off.done();

    const on = mount(true);
    expect(on.visible).toHaveLength(1);
    expect(on.visible[0].innerHTML).not.toBe(offPath);
    on.done();
  });

  it.each([false, true])(
    "sizes the visible icon from thumb-icon-size (checked: %s)",
    (checked) => {
      const { visible, done } = mount(checked);
      const box = visible[0].getBoundingClientRect();
      expect(box.width).toBe(16);
      expect(box.height).toBe(16);
      done();
    },
  );
});
