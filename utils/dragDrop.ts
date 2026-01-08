import type { DragEvent } from "react";

/**
 * Interface for the DataTransfer handlers
 */
export const DragDropUtils = {
  /**
   * Handles the drag start event.
   */
  dragStartHandler: (ev: DragEvent<HTMLElement>) => {
    const dti = ev.dataTransfer.items;
    if (!dti) {
      console.log("Browser does not support DataTransferItem interface");
      return;
    }

    // Change the source element's background color to signify drag has started
    const currentTarget = ev.currentTarget as HTMLElement;
    currentTarget.style.border = "dashed";

    // Add the id of the drag source element to the drag data payload
    const target = ev.target as HTMLElement;
    dti.add(target.id, "text/plain");

    // Tell the browser both copy and move are possible
    ev.dataTransfer.effectAllowed = "copyMove";
  },

  /**
   * Handles the drag over event.
   */
  dragOverHandler: (ev: DragEvent<HTMLElement>) => {
    const dti = ev.dataTransfer.items;
    if (!dti) {
      console.log("Browser does not support DataTransferItem interface");
      return;
    }

    // Change the target element's border to signify a drag over event
    const currentTarget = ev.currentTarget as HTMLElement;
    currentTarget.style.background = "lightblue";
    ev.preventDefault();
  },

  /**
   * Handles the drag leave event.
   */
  dragLeaveHandler: (ev: DragEvent<HTMLElement>) => {
    const currentTarget = ev.currentTarget as HTMLElement;
    currentTarget.style.background = "";
  },

  /**
   * Handles the drop event.
   */
  dropHandler: (ev: DragEvent<HTMLElement>) => {
    ev.preventDefault();
    const dti = ev.dataTransfer.items;
    if (!dti) {
      console.log("Browser does not support DataTransferItem interface");
      return;
    }

    // Get the element where the drop occurred (should be the drop zone)
    const dropZone = ev.currentTarget as HTMLElement;
    dropZone.style.background = "";

    // Get the id of the drag source element
    for (const item of Array.from(dti)) {
      if (item.kind === "string" && item.type.startsWith("text/plain")) {
        item.getAsString((id) => {
          const sourceElement = document.getElementById(id);

          if (!sourceElement) return;

          // Only Move the element if the destination id starts with "dest-"
          if (dropZone.id.startsWith("dest-") || dropZone.id === "dest_move") {
            dropZone.appendChild(sourceElement);
          }

          // Copy the element if the destination id starts with "copy-"
          if (dropZone.id.startsWith("copy-") || dropZone.id === "dest_copy") {
            const nodeCopy = sourceElement.cloneNode(true) as HTMLElement;
            nodeCopy.id = `copy-${Date.now()}`;
            dropZone.appendChild(nodeCopy);
          }
        });
      }
    }
  },

  /**
   * Handles the drag end event.
   */
  dragEndHandler: (ev: DragEvent<HTMLElement>) => {
    const dti = ev.dataTransfer.items;
    if (!dti) {
      console.log("Browser does not support DataTransferItem interface");
      return;
    }

    // Restore source's style (removing the dashed border)
    const target = ev.target as HTMLElement;
    target.style.border = "";

    // Remove all of the items from the list
    dti.clear();
  },
};