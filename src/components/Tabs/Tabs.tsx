import { forwardRef } from "react";
import {
  Tabs as MantineTabs,
  type TabsProps as MantineTabsProps,
  type TabsListProps as MantineTabsListProps,
  type TabsTabProps as MantineTabsTabProps,
  type TabsPanelProps as MantineTabsPanelProps,
} from "@mantine/core";
import {
  filterStylingProps,
  mergeClassNames,
  type RecursicaOverStyled,
} from "../../utils/filterStylingProps";
import styles from "./Tabs.module.css";

import { type RecursicaTabsProps } from "@recursica/adapter-common";

export interface RecursicaTabsPropsExtended
  extends Omit<MantineTabsProps, "variant">,
    RecursicaTabsProps {}

export type TabsProps = RecursicaOverStyled<RecursicaTabsPropsExtended>;

const _Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(props, ref) {
  const {
    variant = "default",
    orientation = "horizontal",
    overStyled = false,
    className,
    ...rest
  } = props;

  const sanitizedProps = filterStylingProps(rest, overStyled);
  const restRecord = sanitizedProps as Record<string, unknown>;

  const mergedClassNames = mergeClassNames(
    {
      list: styles.list,
      tab: styles.tab,
      tabSection: styles.tabSection,
      tabLabel: styles.tabLabel,
      panel: styles.panel,
    },
    restRecord.classNames as Partial<Record<string, string>> | undefined,
  );

  return (
    <MantineTabs
      ref={ref}
      {...(sanitizedProps as MantineTabsProps)}
      variant={variant}
      orientation={orientation}
      className={`${styles.root} ${className || ""}`}
      data-variant={variant}
      data-orientation={orientation}
      data-recursica="tabs"
      data-recursica-styles={variant}
      data-recursica-orientation={orientation}
      // Each Tab is a Mantine-rendered element; the tabs-item contract is applied through `attributes`.
      attributes={{
        ...(sanitizedProps as MantineTabsProps).attributes,
        tab: {
          "data-recursica": "tabs-item",
          "data-recursica-styles": variant,
          "data-recursica-orientation": orientation,
          ...(sanitizedProps as MantineTabsProps).attributes?.tab,
        },
      }}
      classNames={mergedClassNames}
    />
  );
});

_Tabs.displayName = "Tabs";

export type TabsListProps = RecursicaOverStyled<MantineTabsListProps>;

const _TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList(props, ref) {
    const { overStyled = false, ...rest } = props;
    return (
      <MantineTabs.List
        ref={ref}
        {...(filterStylingProps(rest, overStyled) as MantineTabsListProps)}
      />
    );
  },
);
_TabsList.displayName = "Tabs.List";

export type TabsTabProps = RecursicaOverStyled<MantineTabsTabProps>;

const _TabsTab = forwardRef<HTMLButtonElement, TabsTabProps>(
  function TabsTab(props, ref) {
    const { overStyled = false, ...rest } = props;
    return (
      <MantineTabs.Tab
        ref={ref}
        data-recursica-disabled={rest.disabled || undefined}
        {...(filterStylingProps(rest, overStyled) as MantineTabsTabProps)}
      />
    );
  },
);
_TabsTab.displayName = "Tabs.Tab";

export type TabsPanelProps = RecursicaOverStyled<MantineTabsPanelProps>;

const _TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(
  function TabsPanel(props, ref) {
    const { overStyled = false, ...rest } = props;
    return (
      <MantineTabs.Panel
        ref={ref}
        {...(filterStylingProps(rest, overStyled) as MantineTabsPanelProps)}
      />
    );
  },
);
_TabsPanel.displayName = "Tabs.Panel";

export const Tabs: typeof _Tabs & {
  List: typeof _TabsList;
  Tab: typeof _TabsTab;
  Panel: typeof _TabsPanel;
} = Object.assign(_Tabs, {
  List: _TabsList,
  Tab: _TabsTab,
  Panel: _TabsPanel,
});
