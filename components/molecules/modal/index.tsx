'use client';
/**
 * The <dialog> HTML element represents a modal or non-modal dialog box or other interactive component, such as a dismissible alert, inspector, or subwindow.
 *
 * @see https://developer.mozilla.org/es/docs/Web/HTML/Element/dialog
 */

import { createPortal } from "react-dom";

import { ButtonIcon, Text, View } from "@/components";

import type { JSX } from "react";
import type { ModalProps } from "@/components/types";

const Modal = ({
  children,
  className = "",
  title = "Modal",
  description,
  isOpen = false,
  onClose,
  ...props
}: ModalProps): JSX.Element => {
  const onCloseModal = () => {
    if (onClose) {
      onClose();
    }
  };

  if (!isOpen) return <></>;

  return createPortal(
    <View
      type="dialog"
      open={isOpen}
      role="dialog"
      aria-modal="true"
      aria-live="polite"
      aria-atomic="false"
      aria-relevant="additions text"
      className={className}
      {...props}
    >
      <View className="flex flex-row justify-between items-center py-2 border-b-1">
        <Text type="h4" id={title ?? "modal-title"}>
          {title}
        </Text>
        <ButtonIcon
          action={onCloseModal}
          iconLeft={{
            name: "x",
            className: "border-2 rounded-full p-2 px-1 text-xs",
          }}
          className="ml-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 h-auto w-auto top-2 right-2 absolute"
          aria-label="Close modal"
        />
      </View>
      <View id="modal-description" className="p-4">
        {children}
      </View>
    </View>,
    // Should create portal in first child of body to avoid z-index issues
    globalThis.document.body,
  );
};
export default Modal;
