import React from "react";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { RecursicaManifestContext } from "@recursica/adapter-common";
import { Pagination } from "./Pagination";

const role = (style: string, size: string) => ({
  $extensions: {
    "recursica.component": { "selected-variants": { style, size } },
  },
});
const manifest = (props: Record<string, unknown>) => ({
  "ui-kit": { components: { pagination: { properties: props } } },
});
const full = manifest({
  "active-pages": role("solid", "small"),
  "inactive-pages": role("outline", "small"),
  "navigation-controls": role("text", "small"),
});

class Catch extends React.Component<
  { children: React.ReactNode },
  { error?: Error }
> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    return this.state.error ? (
      <span data-error>{this.state.error.message}</span>
    ) : (
      this.props.children
    );
  }
}

function mount(m: Record<string, unknown> | undefined) {
  return mountWith(m, 5, 2);
}

function mountWith(
  m: Record<string, unknown> | undefined,
  total: number,
  defaultValue: number,
) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() =>
    root.render(
      <MantineProvider>
        <Catch>
          <RecursicaManifestContext.Provider value={m}>
            <Pagination total={total} defaultValue={defaultValue} />
          </RecursicaManifestContext.Provider>
        </Catch>
      </MantineProvider>,
    ),
  );
  return {
    container,
    error: container.querySelector("[data-error]")?.textContent,
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

describe("Pagination manifest variants", () => {
  it("renders Buttons with the style and size the manifest selects per role", () => {
    const { container, error, done } = mount(full);
    expect(error).toBeUndefined();
    const active = container.querySelector('[aria-current="page"]');
    expect(active?.getAttribute("data-variant")).toBe("solid");
    expect(active?.getAttribute("data-size")).toBe("small");
    const inactive = [...container.querySelectorAll("button")].find(
      (b) => b.textContent === "3",
    );
    expect(inactive?.getAttribute("data-variant")).toBe("outline");
    // Page numbers sit in the icon slot, so page buttons are icon-only like in Forge.
    expect(active?.getAttribute("data-content")).toBe("icon-only");
    expect(inactive?.getAttribute("data-content")).toBe("icon-only");
    const next = container.querySelector('[aria-label="Next page"]');
    expect(next?.getAttribute("data-variant")).toBe("text");
    expect(next?.getAttribute("data-content")).toBe("icon-only");
    done();
  });

  it("renders a labelled nav with a labelled button per page", () => {
    const { container, error, done } = mount(full);
    expect(error).toBeUndefined();
    expect(container.querySelector("nav")?.getAttribute("aria-label")).toBe(
      "Pagination",
    );
    const three = [...container.querySelectorAll("button")].find(
      (b) => b.textContent === "3",
    );
    expect(three?.getAttribute("aria-label")).toBe("Page 3");
    done();
  });

  it("renders the default dots as a centred icon, not a text ellipsis", () => {
    const { container, error, done } = mountWith(full, 20, 10);
    expect(error).toBeUndefined();
    const dots = container.querySelectorAll(
      '[data-recursica-content="icon-only"]:not(button)',
    );
    expect(dots.length).toBeGreaterThan(0);
    dots.forEach((d) => {
      expect(d.querySelector("svg")).not.toBeNull();
      expect(d.textContent).toBe("");
    });
    done();
  });

  it("widens the icon slot to fit multi-digit page numbers", () => {
    const { container, error, done } = mountWith(full, 1000, 1000);
    expect(error).toBeUndefined();
    // The theme CSS isn't loaded here; give the Button's icon slot its icon-sized square.
    container.style.setProperty(
      "--recursica_ui-kit_components_button_properties_icon",
      "16px",
    );
    const slotFor = (text: string) => {
      const button = [...container.querySelectorAll("button")].find(
        (b) => b.textContent === text,
      );
      const number = button?.querySelector("span > span");
      return { number, slot: number?.parentElement };
    };

    const four = slotFor("1000");
    expect(four.number).toBeTruthy();
    // The slot grows past the 16px icon size and contains the whole number.
    expect(four.slot!.getBoundingClientRect().width).toBeGreaterThan(16);
    expect(four.slot!.clientWidth).toBeGreaterThanOrEqual(
      four.number!.scrollWidth,
    );

    // A single digit keeps the icon-sized slot, so it's still a circle.
    const one = slotFor("1");
    expect(one.slot!.getBoundingClientRect().width).toBe(16);
    done();
  });

  it("throws without a manifest", () => {
    const { error, done } = mount(undefined);
    expect(error).toMatch(/Recursica manifest/);
    done();
  });

  it("throws when a role has no selected variants", () => {
    const { error, done } = mount(
      manifest({ "active-pages": role("solid", "small") }),
    );
    expect(error).toMatch(/navigation-controls selected-variants/);
    done();
  });
});
