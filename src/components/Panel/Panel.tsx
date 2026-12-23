import { forwardRef, useCallback } from "react";
import {
  Drawer as MantineDrawer,
  type DrawerProps as MantineDrawerProps,
  type DrawerRootProps as MantineDrawerRootProps,
  type DrawerOverlayProps as MantineDrawerOverlayProps,
  type DrawerContentProps as MantineDrawerContentProps,
  type DrawerHeaderProps as MantineDrawerHeaderProps,
  type DrawerTitleProps as MantineDrawerTitleProps,
  type DrawerCloseButtonProps as MantineDrawerCloseButtonProps,
  type DrawerBodyProps as MantineDrawerBodyProps,
} from "@mantine/core";
import {
  filterStylingProps,
  mergeClassNames,
  type RecursicaOverStyled,
} from "../../utils/filterStylingProps";
import { useTopmostEscape } from "../../utils/useTopmostEscape";
import styles from "./Panel.module.css";

// ============================================================
// PANEL (Drawer)
// ============================================================

import { type RecursicaPanelProps as BaseRecursicaPanelProps } from "@recursica/adapter-common";

/**
 * Recursica Panel root props. Extends Mantine Drawer.
 */
export interface RecursicaPanelProps
  extends Omit<
      MantineDrawerProps,
      | "size"
      | "styles"
      | "classNames"
      | "style"
      | "position"
      | "opened"
      | "title"
      | "withCloseButton"
      | "closeButtonProps"
      | "withOverlay"
      | "trapFocus"
      | "lockScroll"
      | "returnFocus"
      | "closeOnEscape"
      | "closeOnClickOutside"
    >,
    BaseRecursicaPanelProps {}

export type PanelProps = RecursicaOverStyled<RecursicaPanelProps>;

/**
 * Recursica Panel component wrapping Mantine's Drawer.
 *
 * Panels slide in or expand from the edge of the screen to reveal
 * additional content or functionality. They are commonly used to provide
 * supplementary information, navigation options, or toolsets without
 * cluttering the main interface.
 *
 * ```tsx
 * <Panel opened={opened} onClose={close} title="Panel Title" placement="right">
 *   Content goes here
 *   <Panel.Footer>...</Panel.Footer>
 * </Panel>
 * ```
 *
 * The header is required and always rendered: `title` is required, and an icon-only Recursica
 * Close button (`aria-label` "Close", overridable via `closeButtonAriaLabel`) calls the required
 * `onClose`. The footer is optional. Passing `header` replaces the whole default header; avoid it,
 * because then nothing guarantees the title or the Close button.
 *
 * Always non-modal, with no props to change it: the page behind stays usable
 * (no overlay, focus trap or scroll lock, and no `aria-modal`), focus returns to the opener on close,
 * Escape closes it when no Modal or later Panel is open above it, and outside clicks never do.
 *
 * Mantine Drawer sub-components available via dot-notation:
 * - `Panel.Header` — Top section with title and close button
 * - `Panel.Title` — Title text within the header
 * - `Panel.CloseButton` — Close button within the header
 * - `Panel.Body` — Scrollable body content area
 * - `Panel.Content` — Outer content container
 * - `Panel.Overlay` — Background overlay
 * - `Panel.Root` — Root element for advanced composition
 * - `Panel.Stack` — Stacked drawer context
 */
const PanelBase = function Panel({
  overStyled = false,
  placement = "right",
  keepMounted = true,
  wrapHeaderText = true,
  title,
  onClose,
  closeButtonAriaLabel = "Close",
  header,
  children,
  ...rest
}: PanelProps) {
  const sanitizedProps = filterStylingProps(rest, overStyled);
  const restRecord = sanitizedProps as Record<string, unknown>;

  useTopmostEscape(rest.opened === true, onClose, true);

  // Mantine's Drawer content hardcodes `aria-modal="true"` after spreading props, so it can't be
  // overridden by a prop; a non-modal panel must not tell screen readers the page behind is inert.
  const removeAriaModal = useCallback((node: HTMLElement | null) => {
    node?.removeAttribute("aria-modal");
  }, []);

  // Bind CSS module classes to Mantine's internal classNames API
  const mergedClassNames = mergeClassNames(
    {
      content: `${styles.content} ${
        placement === "right"
          ? styles.contentRight
          : placement === "left"
            ? styles.contentLeft
            : placement === "top"
              ? styles.contentTop
              : styles.contentBottom
      }`,
      root: styles.root,
      header: styles.header,
      title: wrapHeaderText ? styles.titleTruncate : styles.title,
      close: styles.close,
      body: styles.body,
      inner: styles.inner,
    },
    restRecord.classNames as Partial<Record<string, string>> | undefined,
  );

  return (
    <MantineDrawer.Root
      {...(sanitizedProps as unknown as MantineDrawerRootProps)}
      onClose={onClose}
      /* Content-sized: "auto" resolves to `--drawer-size-auto` (set to `auto` on `.root`), so the
         content's width comes from what is in it, bounded by the min-width and max-width tokens in
         `.content`. Set after the props spread so callers can't size the panel. */
      size="auto"
      position={placement} /* Recursica default: right; Mantine default: left */
      keepMounted={keepMounted}
      /* Always non-modal and overlay-less: the page behind stays usable. Escape is handled by
         useTopmostEscape, so Mantine's own window-wide handler is off. */
      trapFocus={false}
      lockScroll={false}
      returnFocus
      closeOnEscape={false}
      closeOnClickOutside={false}
      classNames={mergedClassNames}
    >
      <MantineDrawer.Content ref={removeAriaModal}>
        {header ?? (
          <MantineDrawer.Header>
            <MantineDrawer.Title>{title}</MantineDrawer.Title>
            <PanelCloseButton aria-label={closeButtonAriaLabel} />
          </MantineDrawer.Header>
        )}
        <MantineDrawer.Body>{children}</MantineDrawer.Body>
      </MantineDrawer.Content>
    </MantineDrawer.Root>
  );
};
PanelBase.displayName = "Panel";

// ============================================================
// PANEL FOOTER (custom — Mantine Drawer has no Footer sub-component)
// ============================================================

export type PanelFooterProps = RecursicaOverStyled<
  React.HTMLAttributes<HTMLDivElement>
>;

/**
 * Panel footer section with action buttons.
 * Separated from the body by a divider. Remains fixed at the bottom.
 * This is a Recursica-specific sub-component; Mantine Drawer does not
 * natively provide a footer.
 */
export const PanelFooter = forwardRef<HTMLDivElement, PanelFooterProps>(
  function PanelFooter({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    const classNameProp = (sanitizedProps as Record<string, unknown>)
      .className as string | undefined;

    const finalClassName = classNameProp
      ? `${styles.footer} ${classNameProp}`
      : styles.footer;

    return <div ref={ref} {...sanitizedProps} className={finalClassName} />;
  },
);
PanelFooter.displayName = "PanelFooter";

// ============================================================
// PANEL SUB-COMPONENTS (wrapped so overStyled/filterStylingProps applies)
// ============================================================

export type PanelRootProps = RecursicaOverStyled<MantineDrawerRootProps>;

export const PanelRoot = forwardRef<HTMLDivElement, PanelRootProps>(
  function PanelRoot({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Root
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerRootProps)}
      />
    );
  },
);
PanelRoot.displayName = "PanelRoot";

export type PanelOverlayProps = RecursicaOverStyled<MantineDrawerOverlayProps>;

export const PanelOverlay = forwardRef<HTMLDivElement, PanelOverlayProps>(
  function PanelOverlay({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Overlay
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerOverlayProps)}
      />
    );
  },
);
PanelOverlay.displayName = "PanelOverlay";

export type PanelContentProps = RecursicaOverStyled<MantineDrawerContentProps>;

export const PanelContent = forwardRef<HTMLDivElement, PanelContentProps>(
  function PanelContent({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Content
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerContentProps)}
      />
    );
  },
);
PanelContent.displayName = "PanelContent";

export type PanelHeaderProps = RecursicaOverStyled<MantineDrawerHeaderProps>;

export const PanelHeader = forwardRef<HTMLElement, PanelHeaderProps>(
  function PanelHeader({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Header
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerHeaderProps)}
      />
    );
  },
);
PanelHeader.displayName = "PanelHeader";

export type PanelTitleProps = RecursicaOverStyled<MantineDrawerTitleProps>;

export const PanelTitle = forwardRef<HTMLHeadingElement, PanelTitleProps>(
  function PanelTitle({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Title
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerTitleProps)}
      />
    );
  },
);
PanelTitle.displayName = "PanelTitle";

export type PanelCloseButtonProps =
  RecursicaOverStyled<MantineDrawerCloseButtonProps>;

export const PanelCloseButton = forwardRef<
  HTMLButtonElement,
  PanelCloseButtonProps
>(function PanelCloseButton({ overStyled = false, ...rest }, ref) {
  const sanitizedProps = filterStylingProps(rest, overStyled);
  return (
    <MantineDrawer.CloseButton
      ref={ref}
      // Recursica Button contract (text style, small size, icon-only); read via root `button_properties_*` names.
      data-recursica="button"
      data-recursica-styles="text"
      data-recursica-sizes="small"
      data-recursica-content="icon-only"
      {...(sanitizedProps as unknown as MantineDrawerCloseButtonProps)}
    />
  );
});
PanelCloseButton.displayName = "PanelCloseButton";

export type PanelBodyProps = RecursicaOverStyled<MantineDrawerBodyProps>;

export const PanelBody = forwardRef<HTMLDivElement, PanelBodyProps>(
  function PanelBody({ overStyled = false, ...rest }, ref) {
    const sanitizedProps = filterStylingProps(rest, overStyled);
    return (
      <MantineDrawer.Body
        ref={ref}
        {...(sanitizedProps as unknown as MantineDrawerBodyProps)}
      />
    );
  },
);
PanelBody.displayName = "PanelBody";

// ============================================================
// DOT NOTATION EXPORT
// ============================================================

type PanelComponent = typeof PanelBase & {
  Root: typeof PanelRoot;
  Overlay: typeof PanelOverlay;
  Content: typeof PanelContent;
  Header: typeof PanelHeader;
  Title: typeof PanelTitle;
  CloseButton: typeof PanelCloseButton;
  Body: typeof PanelBody;
  Stack: typeof MantineDrawer.Stack;
  Footer: typeof PanelFooter;
};

export const Panel = PanelBase as PanelComponent;
Panel.Root = PanelRoot;
Panel.Overlay = PanelOverlay;
Panel.Content = PanelContent;
Panel.Header = PanelHeader;
Panel.Title = PanelTitle;
Panel.CloseButton = PanelCloseButton;
Panel.Body = PanelBody;
// Panel.Stack (DrawerStack) only accepts `children` — no styling props to
// strip, so re-exporting Mantine's implementation directly is not a gap.
Panel.Stack = MantineDrawer.Stack;
Panel.Footer = PanelFooter;
