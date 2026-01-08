# Collapsible Component

## Overview

`Collapsible` is a utility component that smoothly animates height changes of its children content. It provides a simple way to create expand/collapse transitions with CSS-based animations.

## Features

- Smooth height transitions with CSS
- Works with any content type (text, components, images, etc.)
- Simple API with just two props
- Built on top of the application's View component
- Optimized with GPU-accelerated transitions

## Installation

This component is part of the internal component library and requires no additional installation.

## Usage

### Basic Usage

```jsx
import { useState } from "react";
import Collapsible from "@/components/molecules/animateHeight";
import { Button } from "@/components/atoms/button";

const ExpandableContent = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? "Collapse" : "Expand"}
      </Button>

      <Collapsible height={isExpanded ? "auto" : 0}>
        <div className="p-4 bg-gray-100">
          <p>This content will animate in and out smoothly.</p>
          <p>Multiple paragraphs or components can be included.</p>
        </div>
      </Collapsible>
    </div>
  );
};
```

### Dynamic Content Heights

```jsx
import { useState } from "react";
import Collapsible from "@/components/molecules/animateHeight";
import { Button } from "@/components/atoms/button";

const ContentSwitcher = () => {
  const [contentType, setContentType] = useState("small");

  // Calculate height based on content type
  const getHeight = () => {
    switch (contentType) {
      case "small":
        return "50px";
      case "medium":
        return "100px";
      case "large":
        return "200px";
      default:
        return 0;
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <Button onClick={() => setContentType("small")}>Small</Button>
        <Button onClick={() => setContentType("medium")}>Medium</Button>
        <Button onClick={() => setContentType("large")}>Large</Button>
      </div>

      <Collapsible height={getHeight()}>
        <div className="bg-blue-100 p-4" style={{ height: getHeight() }}>
          Content with {contentType} height
        </div>
      </Collapsible>
    </div>
  );
};
```

## Props

| Prop       | Type               | Description                                                                                            | Required |
| ---------- | ------------------ | ------------------------------------------------------------------------------------------------------ | -------- |
| `children` | `React.ReactNode`  | Content to be rendered inside the animated container                                                   | Yes      |
| `height`   | `number \| string` | Target height for the container. Can be a number (pixel value) or string (e.g., 'auto', '50%', '10em') | Yes      |

## How It Works

The Collapsible component uses CSS transitions to smoothly animate the height property of its container. When the `height` prop changes, the component will transition smoothly between the old and new height values.

The transition is configured with:

- `transition-all`: Ensures all animatable properties transition, including height
- `duration-300`: Sets a 300ms animation duration (via Tailwind CSS)
- `overflow-hidden`: Prevents content from spilling out during transitions

## Best Practices

### Performance Considerations

- For optimal performance, prefer fixed pixel heights over `auto` when possible
- When using `auto`, be aware that the component needs to calculate the actual height
- Consider using fixed heights for frequently animated elements

### Animation Timing

- The default animation duration (300ms) works well for most UI interactions
- For larger content areas, you might want to adjust animation speed via custom CSS

### Accessibility

- Ensure expandable/collapsible content has appropriate ARIA attributes when used for toggling visibility
- Provide visible indicators when content is expandable/collapsible
- Consider disabling animations for users who prefer reduced motion

## Browser Compatibility

This component works in all modern browsers that support CSS transitions.

## Limitations

- Height animations can cause layout shifts if not managed properly
- Using `auto` for height can cause jumpiness in some browsers
- Very large height changes might not appear smooth on less powerful devices

## Examples

### Accordion Component

```jsx
import { useState } from "react";
import Collapsible from "@/components/molecules/animateHeight";

const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded">
      <button
        className="w-full p-4 text-left font-medium flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>

      <Collapsible height={isOpen ? "auto" : 0}>
        <div className="p-4 border-t">{children}</div>
      </Collapsible>
    </div>
  );
};

// Usage
const AccordionExample = () => (
  <div className="space-y-2">
    <Accordion title="Section 1">
      <p>Content for section 1</p>
    </Accordion>
    <Accordion title="Section 2">
      <p>Content for section 2</p>
    </Accordion>
  </div>
);
```

### Notification Panel

```jsx
import { useState, useEffect } from "react";
import Collapsible from "@/components/molecules/animateHeight";

const NotificationPanel = ({ message, isVisible }) => {
  return (
    <Collapsible height={isVisible ? "60px" : 0}>
      <div className="bg-green-100 border border-green-400 text-green-700 p-4">
        {message}
      </div>
    </Collapsible>
  );
};

// Usage with auto-dismiss
const NotificationExample = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    setShowNotification(true);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <div>
      <button
        onClick={() => showMessage("Operation completed successfully!")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Show Notification
      </button>

      <div className="mt-4">
        <NotificationPanel message={message} isVisible={showNotification} />
      </div>
    </div>
  );
};
```

## [Return list of components](../../README.md#14-component-list)
