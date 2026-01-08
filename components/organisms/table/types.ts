import type { JSX } from "react";

export interface TableProps {
  id: string;
  children: JSX.Element[];
  className?: string;
}
export interface TableHeaderProps {
  children: JSX.Element;
  className?: string;
}
export interface TableRowProps {
  children: JSX.Element[];
  className?: string;
}
export interface TableCellProps {
  children: string | JSX.Element;
  type?: "td" | "th";
  className?: string;
}
