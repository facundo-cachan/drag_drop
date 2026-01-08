import type { ReactNode } from "react";

/**
 * @interface TabItem
 * @description Structure of a single tab item.
 */
export interface TabItem {
  /** Unique identifier for the tab */
  id: string;
  /** Label to display in the tab header */
  label: string | ReactNode;
  /** Content to display when the tab is active */
  content: ReactNode;
  /** Whether the tab is disabled */
  disabled?: boolean;
}

/**
 * @interface TabsProps
 * @description Props for the Tabs component.
 */
export interface TabsProps {
  /** Array of tab items */
  items: TabItem[];
  /** Optional ID of the tab to be active by default */
  defaultActiveTab?: string;
  /** Callback function when a tab is changed */
  onTabChange?: (id: string) => void;
  /** Additional CSS classes for the container */
  className?: string;
  /** Additional CSS classes for the tab list container */
  tabListClassName?: string;
  /** Additional CSS classes for the active tab content */
  contentClassName?: string;
}
