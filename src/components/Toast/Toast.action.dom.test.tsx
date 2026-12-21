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

const LONG =
  "A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.";

function centerY(el: Element) {
  const r = el.getBoundingClientRect();
  return r.top + r.height / 2;
}

function parts(container: HTMLElement) {
  const action = Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent === "Upgrade",
  )!;
  const message = action.parentElement!.previousElementSibling!;
  const close = container.querySelector(".mantine-Notification-closeButton")!;
  const root = container.querySelector(".mantine-Notification-root")!;
  return { action, message, close, root };
}

describe("Toast action slot", () => {
  it.each([
    ["a short message", { children: "A new version is available" }],
    [
      "a title and a long message",
      { title: "Update Available", children: LONG },
    ],
  ])(
    "with %s, centers the action on the toast, level with the close button",
    (_, props) => {
      const container = renderToast({
        ...props,
        action: <button type="button">Upgrade</button>,
      });
      const { action, message, close, root } = parts(container);

      expect(Math.abs(centerY(action) - centerY(close))).toBeLessThan(1);
      expect(Math.abs(centerY(action) - centerY(root))).toBeLessThan(1);

      const m = message.getBoundingClientRect();
      const a = action.getBoundingClientRect();
      const c = close.getBoundingClientRect();
      expect(a.left).toBeGreaterThanOrEqual(m.right + 12);
      expect(c.left).toBeGreaterThanOrEqual(a.right);
      expect(getComputedStyle(action.parentElement!).color).toBe(
        "rgb(1, 2, 3)",
      );
    },
  );

  it("puts the title above the message, beside the action", () => {
    const container = renderToast({
      title: "Update Available",
      children: LONG,
      action: <button type="button">Upgrade</button>,
    });
    const { action, message } = parts(container);
    const title = container.querySelector(".mantine-Notification-title")!;
    expect(title.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      message.getBoundingClientRect().top + 0.5,
    );
    expect(title.getBoundingClientRect().right).toBeLessThanOrEqual(
      action.getBoundingClientRect().left,
    );
  });

  it("leaves a toast without an action unchanged", () => {
    const container = renderToast({ children: "Saved" });
    const description = container.querySelector('[class*="description"]')!;
    expect(description.innerHTML).toBe("Saved");
  });
});
