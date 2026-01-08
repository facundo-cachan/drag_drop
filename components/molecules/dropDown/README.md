# Dropdown Component

## Overview

The Dropdown component renders a labeled selection control. It has been refactored to use a native HTML `<select>` element (via `View type="select"`), ensuring maximum accessibility and native behavior across all devices, particularly on mobile.

## Features

- **Native Accessibility**: Uses semantic `<select>` and `<option>` elements for built-in keyboard navigation and screen reader support.
- **Mobile Optimized**: Triggers the native OS picker on mobile devices (iOS/Android).
- **Flexible Layout**: Accepts `children` to render a label or icon alongside the select input.
- **Themable**: Supports dark mode and custom styling via Tailwind CSS classes.

## Props

| Prop       | Type                     | Description                               | Required | Default |
| ---------- | ------------------------ | ----------------------------------------- | -------- | ------- |
| `children` | `React.ReactNode`        | Elements to render alongside the select   | No       | -       |
| `items`    | `string[]`               | Array of options to display               | Yes      | -       |
| `onSelect` | `(item: string) => void` | Callback function when an item is chosen  | Yes      | -       |

*Note: The `selected` and `isOpen` props from previous versions are currently deprecated as state is managed natively or internally.*

## Usage

### Basic Usage

```tsx
import { Dropdown, Text } from "@/components";

function Example() {
  const options = ["Option A", "Option B", "Option C"];

  const handleSelect = (val: string) => {
    console.log("Selected:", val);
  };

  return (
    <Dropdown items={options} onSelect={handleSelect}>
      <Text type="p">Sort by:</Text>
    </Dropdown>
  );
}
```

## How It Works

The component renders a container `View` with:
1.  Any passed `children` (useful for labels).
2.  A `View` with `type="select"`. This renders a styled HTML `<select>` element.
3.  The `items` array is mapped to `View` elements with `type="option"`, rendering HTML `<option>` tags.

State is managed internally using `useState` to track the current value, initializing with the first item in the list. Changes trigger the `onSelect` callback.

```tsx
// Internal structure representation
<View className="flex items-center gap-2">
  {children}
  <View type="select" onChange={handleChange} value={selected}>
    {items.map(item => (
      <View type="option" value={item}>{item}</View>
    ))}
  </View>
</View>
```

## Accessibility

By leveraging the native `<select>` element, this component automatically receives:
- **Keyboard Support**: Space/Enter to open, Arrow keys to navigate options.
- **Screen Reader Support**: Correct role and value announcements.
- **Focus Management**: Native browser focus outline and tab indexing.

## [Return list of components](../../README.md#14-component-list)
