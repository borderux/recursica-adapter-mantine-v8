import React from "react";
import {
  Notification as MantineNotification,
  type NotificationProps as MantineNotificationProps,
} from "@mantine/core";
import {
  filterStylingProps,
  omitUnsupportedProps,
  mergeClassNames,
  type RecursicaOverStyled,
} from "../../utils/filterStylingProps";
import styles from "./Toast.module.css";

import { type RecursicaToastProps } from "@recursica/adapter-common";

/**
 * Toast component wrapping Mantine's Notification.
 *
 * Can be used as a standalone visual component to display a notification or message.
 */
export type ToastProps = RecursicaOverStyled<
  Omit<MantineNotificationProps, "color" | "radius" | "variant" | "loading"> &
    RecursicaToastProps &
    ToastActionProps
>;

/**
 * The `action` slot. Declared here as well as in `RecursicaToastProps` so it works
 * with versions of `@recursica/adapter-common` that predate the slot.
 */
interface ToastActionProps {
  /** Rendered after the message, before the close button. Typically a small button. */
  action?: React.ReactNode;
}

export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  function Toast(
    {
      overStyled = false,
      variant = "default",
      withCloseButton = true,
      action,
      children,
      ...rest
    },
    ref,
  ) {
    // Props this component intentionally doesn't support — deleted at runtime so they can't leak
    // through even if a caller forces them via plain JavaScript, bypassing the `Omit<>` above.
    const UNSUPPORTED_PROPS = [
      "color", // Colors are token-driven via `data-variant`; Mantine's native palette isn't exposed.
      "radius", // Toast corner radius is controlled by design tokens, not a raw radius prop.
      "loading", // Toast never renders a loading state; always forced off via `loading={false}` below.
    ] as const satisfies readonly (keyof MantineNotificationProps)[];

    const sanitizedProps = omitUnsupportedProps(
      filterStylingProps(rest, overStyled),
      UNSUPPORTED_PROPS,
    );

    // Bind CSS module classes to Mantine's internal classNames API
    // Mantine's Notification has no action slot. With an action, the body becomes a two-column
    // grid and the description is flattened into it, so the action spans the title and message
    // rows and centers on the whole toast, like the close button. See IMPLEMENTATION_NOTES.md.
    const hasAction = action != null && action !== false;
    const hasTitle = Boolean(
      (sanitizedProps as { title?: React.ReactNode }).title,
    );

    const mergedClassNames = mergeClassNames(
      {
        root: styles.root,
        body: styles.body,
        title: styles.title,
        description: styles.description,
        closeButton: styles.closeButton,
        icon: styles.icon,
        loader: styles.loader,
      },
      (sanitizedProps as Record<string, unknown>).classNames as
        | Partial<Record<string, string>>
        | undefined,
    );

    return (
      <MantineNotification
        ref={ref}
        {...(sanitizedProps as unknown as Omit<
          MantineNotificationProps,
          "color" | "radius" | "variant" | "loading"
        >)}
        withCloseButton={withCloseButton}
        withBorder={false} // Border is handled via CSS or tokens if needed
        data-variant={variant}
        data-recursica="toast"
        data-recursica-styles={variant}
        data-with-action={hasAction || undefined}
        data-with-title={hasAction && hasTitle ? true : undefined}
        classNames={mergedClassNames}
        loading={false}
      >
        {hasAction ? (
          <>
            <div className={styles.message}>{children}</div>
            <div className={styles.action}>{action}</div>
          </>
        ) : (
          children
        )}
      </MantineNotification>
    );
  },
);

Toast.displayName = "Toast";
