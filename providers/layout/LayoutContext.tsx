"use client";

import { createContext, useContext, Dispatch, SetStateAction } from "react";

/**
 * Interface representing a User in the system.
 */
export interface User {
  access_token: string;
  created_at: string;
  displayName?: string;
  email: string;
  emailVerified?: boolean;
  id: string;
  phoneNumber?: string;
  photoURL?: string;
  updated_at: string;
}

/**
 * List of available layout types.
 */
export const layoutList = [
  "Vertical",
  "Hovered",
  "Horizontal",
  "Two Column",
] as const;
export type LayoutType = (typeof layoutList)[number];

/**
 * Interface representing the state of a modal.
 */
export interface ModalState {
  isOpen: boolean;
  title: string;
  description: string;
  onClose: () => void;
}
/**
 * Initial state for the modal.
 */
export const initialModalState: ModalState = {
  isOpen: false,
  title: "Modal",
  description: "Modal description",
  onClose: () => { },
};

/**
 * Interface for the Layout Context.
 */
export interface LayoutContextType {
  /** The fully authenticated user object or undefined if not logged in. */
  userAuth: Partial<User> | undefined;
  /** Current layout mode. */
  layout: LayoutType;
  /** Function to change the layout mode. */
  changeLayout: (newLayout: LayoutType) => void;
  /** Current text direction (ltr or rtl). */
  dir: string;
  /** Function to change the text direction. */
  changeDir: (newDir: string) => void;
  /** Translation function. */
  t: (key: string) => string;

  /** Modal visibility state. */
  showModal: ModalState;
  /** Function to show/hide the modal. */
  setShowModal: Dispatch<SetStateAction<ModalState>>;
}

export const LayoutContext = createContext<LayoutContextType | undefined>(
  undefined,
);

/**
 * Custom hook to consume the LayoutContext.
 *
 * @returns {LayoutContextType} The context value.
 * @throws {Error} If used outside of a LayoutProvider.
 */
export const useLayout = (): LayoutContextType => {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
};
