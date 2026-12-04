import { forwardRef } from "react";
import {
  Title as MantineTitle,
  type TitleProps as MantineTitleProps,
} from "@mantine/core";
import {
  filterStylingProps,
  omitUnsupportedProps,
  type RecursicaOverStyled,
} from "../../utils/filterStylingProps";

import { type RecursicaHeadingProps } from "@recursica/adapter-common";
import styles from "./Heading.module.css";

/** Styling props callers may set without `overStyled`: alignment and width bounds. Weight comes
 * from the typography token; use `<strong>` or `<em>` for emphasis. */
type AllowedStylingProps = "ta" | "w" | "miw" | "maw";

export type HeadingProps = RecursicaOverStyled<
  Omit<MantineTitleProps, "size" | "color"> & RecursicaHeadingProps,
  "color" | AllowedStylingProps
>;

/**
 * Enforces highly accessible structural markup utilizing semantic `<h1>` through `<h6>` tags securely bound directly to Recursica typographic scales.
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  function Heading(
    {
      overStyled = false,
      order = 1,
      emphasis = "high",
      color = "default",
      ta,
      w,
      miw,
      maw,
      ...rest
    },
    ref,
  ) {
    // Props this component intentionally doesn't support — deleted at runtime so they can't leak
    // through even if a caller forces them via plain JavaScript, bypassing the `Omit<>` above.
    const UNSUPPORTED_PROPS = [
      "size", // Recursica controls Heading sizing via the `order` prop + typography tokens, not Mantine's native `size`.
    ] as const satisfies readonly (keyof MantineTitleProps)[];

    const sanitizedProps = omitUnsupportedProps(
      filterStylingProps(rest, overStyled),
      UNSUPPORTED_PROPS,
    );
    const classNameProp = (sanitizedProps as Record<string, unknown>)
      .className as string | undefined;

    const typographyClass = `recursica_brand_typography_h${order}`;
    const mergedClassName = [typographyClass, styles.root, classNameProp]
      .filter(Boolean)
      .join(" ");

    // `color` and `emphasis` are Recursica semantic tokens surfaced as data attributes so the CSS
    // module can bind them to layer/opacity design tokens (see Heading.module.css) — mirrors Text.
    return (
      <MantineTitle
        ref={ref}
        {...(sanitizedProps as unknown as MantineTitleProps)}
        order={order}
        ta={ta}
        w={w}
        miw={miw}
        maw={maw}
        data-color={color}
        data-emphasis={emphasis}
        className={mergedClassName}
      />
    );
  },
);
Heading.displayName = "Heading";
