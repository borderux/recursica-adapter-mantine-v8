import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Text } from "./Text";

function render(props: Record<string, unknown>): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  flushSync(() =>
    createRoot(container).render(
      <MantineProvider>
        <Text {...props}>Content</Text>
      </MantineProvider>,
    ),
  );
  return container.querySelector("p") as HTMLElement;
}

describe("Text style props", () => {
  it("applies fw, ta, w, miw and maw without overStyled", () => {
    const el = render({
      fw: 700,
      ta: "center",
      w: "50%",
      miw: "10%",
      maw: "90%",
    });
    expect(getComputedStyle(el).fontWeight).toBe("700");
    expect(getComputedStyle(el).textAlign).toBe("center");
    expect(el.style.width).toBe("50%");
    expect(el.style.minWidth).toBe("10%");
    expect(el.style.maxWidth).toBe("90%");
  });

  it("still blocks other styling props without overStyled", () => {
    const el = render({
      style: { textAlign: "right" },
      className: "x",
      px: "5%",
    });
    expect(el.style.textAlign).toBe("");
    expect(el.classList.contains("x")).toBe(false);
    expect(el.style.paddingLeft).toBe("");
  });

  it("wraps normally instead of balancing lines", () => {
    expect(getComputedStyle(render({})).textWrap).not.toBe("balance");
  });
});
