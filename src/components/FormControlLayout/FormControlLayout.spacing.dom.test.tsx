import "@mantine/core/styles.css";
import React from "react";
import { describe, it, expect } from "vitest";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { MantineProvider } from "@mantine/core";
import { TextField } from "../TextField/TextField";
import { NumberInput } from "../NumberInput/NumberInput";

// The theme CSS isn't loaded here; set the tokens the spacing reads to distinct values so the
// test can tell which one was used.
const TEXT_FIELD_MARGIN = 12;
const NUMBER_INPUT_MARGIN = 20;

function mount(node: React.ReactElement) {
  const container = document.createElement("div");
  container.style.setProperty(
    "--recursica_ui-kit_components_text-field_properties_top-bottom-margin",
    `${TEXT_FIELD_MARGIN}px`,
  );
  container.style.setProperty(
    "--recursica_ui-kit_components_number-input_properties_top-bottom-margin",
    `${NUMBER_INPUT_MARGIN}px`,
  );
  document.body.appendChild(container);
  const root = createRoot(container);
  flushSync(() => root.render(<MantineProvider>{node}</MantineProvider>));
  const fields = [
    ...container.querySelectorAll<HTMLElement>("[data-form-layout]"),
  ];
  return {
    container,
    fields,
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

const margins = (el: HTMLElement) => {
  const s = getComputedStyle(el);
  return { top: s.marginTop, bottom: s.marginBottom };
};

describe("space between form fields", () => {
  it("gives a field on its own no outer margin", () => {
    const { fields, done } = mount(<TextField label="Name" />);
    try {
      expect(margins(fields[0])).toEqual({ top: "0px", bottom: "0px" });
    } finally {
      done();
    }
  });

  it("gives a field in a row beside other elements no outer margin", () => {
    const { fields, done } = mount(
      <div style={{ display: "flex", alignItems: "center" }}>
        <span>1</span>
        <TextField aria-label="Label" />
        <button type="button">Remove</button>
      </div>,
    );
    try {
      expect(margins(fields[0])).toEqual({ top: "0px", bottom: "0px" });
    } finally {
      done();
    }
  });

  it("spaces stacked fields by the lower field's top-bottom-margin, with nothing after the last", () => {
    const { fields, done } = mount(
      <div>
        <TextField label="First" />
        <NumberInput label="Second" />
        <TextField label="Third" />
      </div>,
    );
    try {
      expect(margins(fields[0])).toEqual({ top: "0px", bottom: "0px" });
      expect(margins(fields[1])).toEqual({
        top: `${NUMBER_INPUT_MARGIN}px`,
        bottom: "0px",
      });
      expect(margins(fields[2])).toEqual({
        top: `${TEXT_FIELD_MARGIN}px`,
        bottom: "0px",
      });

      const gap =
        fields[1].getBoundingClientRect().top -
        fields[0].getBoundingClientRect().bottom;
      expect(gap).toBe(NUMBER_INPUT_MARGIN);
    } finally {
      done();
    }
  });

  it("does not space a field that follows something other than a field", () => {
    const { fields, done } = mount(
      <div>
        <h2>Section</h2>
        <TextField label="First" />
      </div>,
    );
    try {
      expect(margins(fields[0])).toEqual({ top: "0px", bottom: "0px" });
    } finally {
      done();
    }
  });
});
