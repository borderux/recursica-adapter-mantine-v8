import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { TransferList, type RecursicaTransferListData } from "./TransferList";

const data: RecursicaTransferListData = [
  [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "carrot", label: "Carrot", group: "Vegetables" },
    { value: "pea", label: "Pea", group: "Vegetables" },
  ],
  [{ value: "kiwi", label: "Kiwi" }],
];

function mount(props: { disabled?: boolean; helperText?: string } = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  let latest: RecursicaTransferListData | undefined;
  flushSync(() =>
    root.render(
      <MantineProvider>
        <TransferList
          label="Produce"
          defaultData={data}
          onChange={(next) => (latest = next)}
          {...props}
        />
      </MantineProvider>,
    ),
  );
  const pane = (id: "source" | "target") =>
    container.querySelector(`[data-pane="${id}"]`) as HTMLElement;
  const box = (id: "source" | "target", label: string) => {
    const labelEl = [...pane(id).querySelectorAll("label")].find(
      (l) => l.textContent === label,
    );
    return pane(id).querySelector(
      `#${CSS.escape(labelEl!.htmlFor)}`,
    ) as HTMLInputElement;
  };
  const labels = (id: "source" | "target") =>
    [...pane(id).querySelectorAll("label")]
      .map((l) => l.textContent)
      .filter((t) => t && t !== "Vegetables");
  const click = (el: HTMLElement) => flushSync(() => el.click());
  const button = (name: string) =>
    container.querySelector(`button[aria-label="${name}"]`) as HTMLElement;
  return {
    container,
    pane,
    box,
    labels,
    click,
    button,
    latest: () => latest,
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

function typeInto(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;
  flushSync(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("TransferList", () => {
  it("checks rows in both ungrouped and named groups", () => {
    const t = mount();
    expect(t.box("source", "Apple").checked).toBe(false);
    t.click(t.box("source", "Apple"));
    t.click(t.box("source", "Pea"));
    expect(t.box("source", "Apple").checked).toBe(true);
    expect(t.box("source", "Pea").checked).toBe(true);
    expect(t.box("source", "Banana").checked).toBe(false);
    expect(t.box("source", "Carrot").checked).toBe(false);

    t.click(t.box("source", "Apple"));
    expect(t.box("source", "Apple").checked).toBe(false);
    expect(t.box("source", "Pea").checked).toBe(true);
    t.done();
  });

  it("moves the checked rows across groups and clears the selection", () => {
    const t = mount();
    t.click(t.box("source", "Banana"));
    t.click(t.box("source", "Carrot"));
    t.click(t.button("Move selected to Selected"));
    expect(t.labels("source")).toEqual(["Apple", "Pea"]);
    expect(t.labels("target")).toEqual(["Kiwi", "Banana", "Carrot"]);
    expect(t.latest()?.[1].map((i) => i.value)).toEqual([
      "kiwi",
      "banana",
      "carrot",
    ]);
    expect(t.box("source", "Apple").checked).toBe(false);
    expect(t.box("target", "Banana").checked).toBe(false);
    t.done();
  });

  it("keeps rows hidden by the search selected", () => {
    const t = mount();
    t.click(t.box("source", "Apple"));
    const search = t
      .pane("source")
      .querySelector(
        'input[aria-label="Filter available"]',
      ) as HTMLInputElement;
    typeInto(search, "ban");
    expect(t.labels("source")).toEqual(["Banana"]);
    t.click(t.box("source", "Banana"));
    typeInto(search, "");
    expect(t.box("source", "Apple").checked).toBe(true);
    expect(t.box("source", "Banana").checked).toBe(true);
    t.done();
  });

  it("shows helperText as assistive text instead of leaking it to the DOM", () => {
    const t = mount({ helperText: "Pick what to buy" });
    expect(t.container.textContent).toContain("Pick what to buy");
    expect(t.container.querySelector("[helpertext]")).toBeNull();
    t.done();
  });

  it("disables every row when disabled", () => {
    const t = mount({ disabled: true });
    expect(t.box("source", "Apple").disabled).toBe(true);
    expect(t.box("source", "Carrot").disabled).toBe(true);
    expect(t.box("target", "Kiwi").disabled).toBe(true);
    t.done();
  });
});
