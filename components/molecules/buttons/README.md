# Button Components

This directory contains enhanced button components that extend the base Button component with additional functionality.

## Table of Contents

- [ButtonIcon Component](#buttonicon-component)

---

## ButtonIcon Component

### Overview

The ButtonIcon component extends the base Button component with the ability to include icons on the left and/or right sides of the button text. It's perfect for creating buttons with visual indicators, action buttons, or navigation elements with directional icons.

### Features

- Support for left and/or right icons
- Works with both icon names (strings) and custom ReactNode elements
- Inherits all the functionality of the base Button component
- Customizable styling for both the button container and text/icons
- Flexible content handling (text or components)

### Props

| Prop        | Type                  | Description                                                          | Required | Default |
| ----------- | --------------------- | -------------------------------------------------------------------- | -------- | ------- |
| `action`    | `() => void`          | Function called when the button is clicked                           | Yes      | -       |
| `children`  | `string \| ReactNode` | Content displayed in the button (typically text)                     | No       | -       |
| `left`      | `string \| ReactNode` | Icon displayed on the left side (string for icon name or ReactNode)  | No       | -       |
| `right`     | `string \| ReactNode` | Icon displayed on the right side (string for icon name or ReactNode) | No       | -       |
| `className` | `string`              | Additional CSS classes for the button                                | No       | `''`    |
| `styleText` | `string`              | Additional CSS classes for the text and icons                        | No       | `''`    |
| `disabled`  | `boolean`             | Whether the button is disabled                                       | No       | `false` |
| `loading`   | `boolean`             | Whether the button is in a loading state                             | No       | `false` |

All other props from the base Button component are also supported.

### Usage

#### Basic Icon Button

```jsx
import { ButtonIcon } from "../..";

function BasicIconButton() {
  const handleClick = () => {
    console.log("Button clicked!");
  };

  return (
    <ButtonIcon
      action={handleClick}
      left="arrow-right"
      className="px-4 py-2 bg-blue-500 text-white rounded-md"
    >
      Next Page
    </ButtonIcon>
  );
}
```

#### Button with Both Icons

```jsx
import { ButtonIcon } from "../..";

function NavigationButton() {
  const handleNavigation = () => {
    console.log("Navigating...");
  };

  return (
    <ButtonIcon
      action={handleNavigation}
      left="location"
      right="arrow-right"
      className="px-4 py-2 bg-gray-100 rounded-full border border-gray-300 hover:bg-gray-200"
      styleText="text-gray-800 font-medium"
    >
      Navigate to Location
    </ButtonIcon>
  );
}
```

#### Icon-Only Button

```jsx
import { ButtonIcon } from "../..";

function IconOnlyButton() {
  const handleSearch = () => {
    console.log("Opening search...");
  };

  return (
    <ButtonIcon
      action={handleSearch}
      left="search"
      className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
      aria-label="Search"
    />
  );
}
```

#### Custom Icon Component

```jsx
import { ButtonIcon } from "../..";
import CustomSVGIcon from "@/components/atoms/customSVGIcon";

function CustomIconButton() {
  const handleAction = () => {
    console.log("Custom action...");
  };

  return (
    <ButtonIcon
      action={handleAction}
      left={<CustomSVGIcon className="w-5 h-5 mr-2" />}
      className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
    >
      Custom Action
    </ButtonIcon>
  );
}
```

#### Loading State Button

```jsx
import { useState } from "react";
import { ButtonIcon } from "../..";

function LoadingButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log("Form submitted!");
    }, 2000);
  };

  return (
    <ButtonIcon
      action={handleSubmit}
      left="save"
      loading={isLoading}
      disabled={isLoading}
      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-blue-300"
    >
      {isLoading ? "Saving..." : "Save Changes"}
    </ButtonIcon>
  );
}
```

### How It Works

The ButtonIcon component is a wrapper around the base Button component that adds icon support:

1. **Icon Placement**: Renders icons on the left and/or right side of the button content
2. **Icon Handling**: Accepts either icon names (strings) or custom ReactNode elements
3. **Content Wrapping**: Wraps text content in a Text component with customizable styling
4. **Action Handling**: Passes the action handler to the base Button

Key implementation details:

```jsx
const ButtonIcon = ({
  children,
  left,
  right,
  className,
  styleText,
  action
}: ButtonIconProps): ReactNode => (
  <Button action={action} className={className}>
    {left ? typeof left === 'string' ? <Icon name={left} className={styleText} /> : left : null}
    {children ? <Text className={styleText}>{children}</Text> : null}
    {right ? typeof right === 'string' ? <Icon name={right} className={styleText} /> : right : null}
  </Button>
);
```

### Suggested Improvements

#### 1. Add Default Values for Props

```jsx
const ButtonIcon = ({
  children,
  left,
  right,
  className = '',
  styleText = '',
  action,
  ...props
}: ButtonIconProps): ReactNode => (
  <Button action={action} className={className} {...props}>
    {/* Component content */}
  </Button>
);
```

#### 2. Update Type Definition for `styleText`

```tsx
type ButtonIconProps = Omit<ButtonProps, "children"> & {
  children?: string | ReactNode;
  left?: string | ReactNode;
  right?: string | ReactNode;
  styleText?: string;
};
```

#### 3. Enhance Accessibility for Icon-Only Buttons

```jsx
const ButtonIcon = ({
  children,
  left,
  right,
  className = '',
  styleText = '',
  action,
  ...props
}: ButtonIconProps): ReactNode => {
  // Ensure aria-label is set for icon-only buttons
  if (!children && !props['aria-label']) {
    console.warn('ButtonIcon: Icon-only buttons should have an aria-label prop for accessibility');
  }

  return (
    <Button action={action} className={className} {...props}>
      {/* Component content */}
    </Button>
  );
};
```

#### 4. Add Icon Size Customization

```tsx
type ButtonIconProps = Omit<ButtonProps, "children"> & {
  children?: string | ReactNode;
  left?: string | ReactNode;
  right?: string | ReactNode;
  styleText?: string;
  iconSize?: "sm" | "md" | "lg";
};
```

Implementation:

```jsx
const ButtonIcon = ({
  children,
  left,
  right,
  className = '',
  styleText = '',
  iconSize = 'md',
  action,
  ...props
}: ButtonIconProps): ReactNode => {
  const iconClass = `${styleText} icon-${iconSize}`;

  return (
    <Button action={action} className={className} {...props}>
      {left ? typeof left === 'string' ? <Icon name={left} className={iconClass} /> : left : null}
      {children ? <Text className={styleText}>{children}</Text> : null}
      {right ? typeof right === 'string' ? <Icon name={right} className={iconClass} /> : right : null}
    </Button>
  );
};
```

#### 5. Add Spacing Between Icons and Text

```jsx
const ButtonIcon = ({
  children,
  left,
  right,
  className = '',
  styleText = '',
  action,
  ...props
}: ButtonIconProps): ReactNode => (
  <Button action={action} className={`flex items-center ${className}`} {...props}>
    {left ?
      <span className={`${children ? 'mr-2' : ''}`}>
        {typeof left === 'string' ? <Icon name={left} className={styleText} /> : left}
      </span> : null}
    {children ? <Text className={styleText}>{children}</Text> : null}
    {right ?
      <span className={`${children ? 'ml-2' : ''}`}>
        {typeof right === 'string' ? <Icon name={right} className={styleText} /> : right}
      </span> : null}
  </Button>
);
```

### Accessibility Considerations

- Always provide an `aria-label` for icon-only buttons
- Ensure sufficient color contrast between button text/icons and background
- Use appropriate semantic HTML elements for button roles
- Consider focus states and keyboard navigation

### Best Practices

#### Implementation

- Keep button text concise and clear
- Use icons that clearly communicate their action
- Maintain consistent button styling across the application
- Consider the appropriate button type (button, submit, reset)

#### UX Considerations

- Use appropriate button sizes for different contexts
- Ensure button states (hover, active, disabled) are clearly distinguishable
- Provide sufficient touch target size for mobile devices
- Use loading states for asynchronous actions

## [Return list of components](../../README.md#14-component-list)
