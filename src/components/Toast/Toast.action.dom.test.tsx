import "@mantine/core/styles.css";
import { describe, it, expect, afterEach } from "vitest";
import { createRoot, type Root } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { Toast, type ToastProps } from "./Toast";

let cleanup: (() => void) | undefined;
afterEach(() => cleanup?.());

function renderToast(props: ToastProps) {
  const container = document.createElement("div");
  container.style.width = "480px";
  // The theme CSS isn't loaded here; set the tokens the action layout reads.
  container.style.setProperty(
    "--recursica_ui-kit_components_toast_properties_spacing",
    "12px",
  );
  container.style.setProperty(
    "--recursica_ui-kit_components_toast_properties_colors_button",
    "rgb(1, 2, 3)",
  );
  document.body.appendChild(container);
  const root: Root = createRoot(container);
  flushSync(() =>
    root.render(
      <MantineProvider>
        <Toast {...props} />
      </MantineProvider>,
    ),
  );
  cleanup = () => {
    root.unmount();
    container.remove();
  };
  return container;
}

describe("Toast action slot", () => {
  it("renders the action beside the message, before the close button", () => {
    const container = renderToast({
      children: "A new version is available",
      action: <button type="button">Upgrade</button>,
    });
    const action = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent === "Upgrade",
    )!;
    const message = action.parentElement!.previousElementSibling!;
    const close = container.querySelector(".mantine-Notification-closeButton")!;
    expect(action.textContent).toBe("Upgrade");

    const m = message.getBoundingClientRect();
    const a = action.getBoundingClientRect();
    const c = close.getBoundingClientRect();
    // Same row: vertical centers line up rather than the action dropping below.
    expect(
      Math.abs(m.top + m.height / 2 - (a.top + a.height / 2)),
    ).toBeLessThan(2);
    expect(a.left).toBeGreaterThanOrEqual(m.right + 12);
    expect(c.left).toBeGreaterThanOrEqual(a.right);
    expect(getComputedStyle(action.parentElement!).color).toBe("rgb(1, 2, 3)");
  });

  it("leaves a toast without an action unchanged", () => {
    const container = renderToast({ children: "Saved" });
    const description = container.querySelector('[class*="description"]')!;
    expect(description.innerHTML).toBe("Saved");
  });
});
