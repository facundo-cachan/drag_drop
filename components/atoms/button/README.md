# Button Component

## Overview

The Button component is a versatile, customizable button that extends the native HTML button element with additional functionality. It supports various states, including loading and disabled states, and ensures proper accessibility attributes.

## Current Implementation

```jsx
import React from 'react';
import { Text } from '@/components';

import './styles.css';

import type ButtonProps from './types';
import type { ReactNode } from 'react';

const Button = ({
  children,
  action,
  className = '',
  disabled,
  loading,
  styleText = '',
  ...props
}: ButtonProps): ReactNode => {
  const label = typeof children === 'string' ? children : (props?.name ?? 'Button');
  props.type = props.type ?? 'button';
  props.role = props.role ?? 'button';
  props['aria-label'] = props['aria-label'] ?? (typeof children === 'string' ? children : 'label');
  props['aria-describedby'] = props.description ?? label;

  return (
    <button
      onClick={action}
      className={className.concat(disabled || loading ? ' disabled' : ' ')}
      {...props}>
      {typeof children === 'string' ? (
        <Text className={'text '.concat(styleText ?? '')}>{children}</Text>
      ) : (
        <>{children}</>
      )}
      {loading ? <Text>Loading...</Text> : null}
    </button>
  );
};
```

## Props

| Prop          | Type                                   | Description                                 | Required | Default    |
| ------------- | -------------------------------------- | ------------------------------------------- | -------- | ---------- |
| `children`    | `string \| ReactNode`                  | Content of the button                       | Yes      | -          |
| `action`      | `MouseEventHandler<HTMLButtonElement>` | Function called when button is clicked      | Yes      | -          |
| `className`   | `string`                               | Additional CSS classes                      | No       | `''`       |
| `disabled`    | `boolean`                              | Whether the button is disabled              | No       | `false`    |
| `loading`     | `boolean`                              | Whether to show a loading state             | No       | `false`    |
| `styleText`   | `string`                               | Additional CSS classes for the text content | No       | `''`       |
| `description` | `string`                               | Description for aria-describedby            | No       | -          |
| `type`        | `'button' \| 'submit' \| 'reset'`      | HTML button type                            | No       | `'button'` |

All standard HTML button attributes are also supported.

## Basic Usage

```jsx
import { Button } from "../..";

function ButtonExample() {
  const handleClick = () => {
    console.log("Button clicked!");
  };

  return (
    <Button
      action={handleClick}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      Click Me
    </Button>
  );
}
```

## States and Variations

### Disabled Button

```jsx
import { Button } from "../..";

function DisabledButtonExample() {
  return (
    <Button
      action={() => {}}
      disabled={true}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      Disabled Button
    </Button>
  );
}
```

### Loading Button

```jsx
import { Button } from "../..";
import { useState } from "react";

function LoadingButtonExample() {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    // Simulate async operation
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <Button
      action={handleClick}
      loading={isLoading}
      disabled={isLoading}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      {isLoading ? "Processing..." : "Submit"}
    </Button>
  );
}
```

### Button with Icon

```jsx
import { Button } from "../..";
import { Icon } from "../..";

function IconButtonExample() {
  return (
    <Button
      action={() => console.log("Clicked!")}
      className="bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2"
    >
      <Icon name="check" />
      Save Changes
    </Button>
  );
}
```

### Submit Button

```jsx
import { Button } from "../..";

function FormExample() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <Button
        type="submit"
        action={() => {}}
        className="bg-purple-500 text-white px-4 py-2 rounded mt-4"
      >
        Submit Form
      </Button>
    </form>
  );
}
```

## Implementation Details

The Button component:

1. **Wraps Content in Text Component**: String children are automatically wrapped in a Text component for consistent styling
2. **Sets Appropriate ARIA Attributes**: Adds aria-label and aria-describedby based on content
3. **Handles Loading State**: Displays "Loading..." text when in loading state
4. **Adds Disabled Styling**: Applies the 'disabled' class when button is disabled or loading
5. **Default Type and Role**: Sets type="button" and role="button" by default if not provided

## Suggested Improvements

### 1. Enhanced Loading State

```jsx
import React from "react";
import { Text, Spinner } from "../..";

const Button = ({
  children,
  action,
  className = "",
  disabled,
  loading,
  styleText = "",
  ...props
}) => {
  // ... existing code ...

  return (
    <button
      onClick={action}
      className={`${className} ${disabled || loading ? "disabled" : ""}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      <span className="button-content">
        {loading && <Spinner size="sm" className="mr-2" />}
        {typeof children === "string" ? (
          <Text className={`text ${styleText}`}>{children}</Text>
        ) : (
          <>{children}</>
        )}
      </span>
    </button>
  );
};
```

### 2. Improved Type Definition

```typescript
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "text";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & {
  children: ReactNode;
  action: MouseEventHandler<HTMLButtonElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  styleText?: string;
  description?: string;
};

export default ButtonProps;
```

### 3. CSS Custom Properties

```css
.button {
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: 0.375rem;
  transition: all 150ms ease-in-out;
}

.button-primary {
  background-color: var(--color-primary);
  color: white;
}

.button-secondary {
  background-color: var(--color-secondary);
  color: white;
}

.button-outline {
  background-color: transparent;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}

.button-text {
  background-color: transparent;
  color: var(--color-primary);
}

.button-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.button-md {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

.button-lg {
  padding: 1rem 2rem;
  font-size: 1.125rem;
}

.button-full-width {
  width: 100%;
}

.button:disabled,
.button.disabled {
  opacity: 0.65;
  pointer-events: none;
}
```

## Accessibility Considerations

- Uses appropriate ARIA attributes for different states
- Ensures keyboard accessibility
- Provides visual feedback for different states
- Maintains proper contrast ratios for text

## Best Practices

1. **Action Handler**: The `action` prop should contain the event handling logic, not DOM manipulation.

2. **Loading State**: When setting `loading` to true, also set `disabled` to prevent multiple clicks.

3. **Button Types**: Use `type="button"` for triggering JavaScript actions and `type="submit"` for form submissions.

4. **Icon Buttons**: For buttons with only an icon, always provide an `aria-label` for accessibility.

5. **Consistent Styling**: Use the same button component throughout your application for consistent UX.

## [Return list of components](../../README.md#14-component-list)
