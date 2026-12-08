import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Heading } from "./Heading";

function render(props: Record<string, unknown>): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  flushSync(() =>
    createRoot(container).render(
      <MantineProvider>
        <Heading {...props}>Content</Heading>
      </MantineProvider>,
    ),
  );
  return container.querySelector("h1") as HTMLElement;
}

describe("Heading style props", () => {
  it("applies ta, w, miw and maw without overStyled", () => {
    const el = render({
      ta: "center",
      w: "50%",
      miw: "10%",
      maw: "90%",
    });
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
      fw: 700,
    });
    expect(el.style.textAlign).toBe("");
    expect(el.classList.contains("x")).toBe(false);
    expect(el.style.paddingLeft).toBe("");
    expect(el.style.fontWeight).toBe("");
  });

  it("balances wrapped lines", () => {
    expect(getComputedStyle(render({})).textWrap).toBe("balance");
  });
});
