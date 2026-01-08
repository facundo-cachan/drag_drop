# Text Component

## Overview

The Text component is a simple yet powerful wrapper for text-based HTML elements. It provides a unified interface for rendering different text elements (headings, paragraphs, spans, etc.) with consistent styling and behavior, while enabling proper semantic HTML structure in your application.

## Props

| Prop        | Type                                                                                                          | Description                                                            | Required | Default  |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------- | -------- |
| `children`  | `string \| ReactNode`                                                                                         | Content to be rendered within the text element                         | Yes      | -        |
| `className` | `string`                                                                                                      | CSS classes to apply to the element                                    | No       | -        |
| `type`      | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p' \| 'pre' \| 'label' \| 'legend' \| 'span' \| 'textarea'` | The HTML element to render                                             | No       | `'span'` |
| `htmlFor`   | `string`                                                                                                      | For label elements, specifies which form element the label is bound to | No       | -        |

Plus any other standard HTML attributes applicable to the chosen element type.

## Usage Examples

### Basic Usage

```jsx
import { Text } from "../..";

function BasicTextExample() {
  return (
    <div>
      <Text>This is a default span element</Text>
    </div>
  );
}
```

### Different Text Types

```jsx
import { Text } from "../..";

function TextTypesExample() {
  return (
    <div>
      <Text type="h1">This is a Heading 1</Text>
      <Text type="h2">This is a Heading 2</Text>
      <Text type="p">
        This is a paragraph of text with standard styling. It demonstrates the
        Text component's ability to render different semantic HTML elements
        while maintaining consistent styling patterns.
      </Text>
      <Text type="span">This is an inline span element</Text>
    </div>
  );
}
```

### With Custom Styling

```jsx
import { Text } from "../..";

function StyledTextExample() {
  return (
    <div>
      <Text type="h2" className="text-2xl font-bold text-blue-600 mb-4">
        Styled Heading
      </Text>

      <Text type="p" className="text-gray-700 leading-relaxed">
        This paragraph has custom styling applied through the className prop,
        demonstrating how the Text component can be styled using utility classes
        or custom CSS.
      </Text>
    </div>
  );
}
```

### With Label and Form Element

```jsx
import { Input, Text } from "../..";

function LabelTextExample() {
  return (
    <div className="form-group">
      <Text type="label" htmlFor="username" className="block mb-2 font-medium">
        Username:
      </Text>
      <Input id="username" type="text" placeholder="Enter your username" />
    </div>
  );
}
```

### With Nested Content

```jsx
import { Text } from "../..";

function NestedContentExample() {
  return (
    <Text type="p" className="instructions">
      Please follow these steps:
      <ul>
        <li>
          <Text type="span" className="step">
            Step 1:
          </Text>
          <Text type="span">Create your account</Text>
        </li>
        <li>
          <Text type="span" className="step">
            Step 2:
          </Text>
          <Text type="span">Verify your email</Text>
        </li>
        <li>
          <Text type="span" className="step">
            Step 3:
          </Text>
          <Text type="span">Complete your profile</Text>
        </li>
      </ul>
    </Text>
  );
}
```

## Implementation Details

The Text component:

1. **Element Creation**: Uses React's `createElement` function to dynamically create different HTML elements
2. **Type Validation**: Ensures the element type is one of the predefined valid HTML text elements
3. **Prop Forwarding**: Passes through all standard HTML attributes to the created element
4. **Children Support**: Works with both string content and complex React nodes as children

## Suggested Improvements

### 1. Add Typography-Specific Props

Enhance the component with typography-specific controls:

```tsx
type TextProps = {
  // Existing props
  weight?: "normal" | "medium" | "semibold" | "bold";
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl";
  align?: "left" | "center" | "right" | "justify";
  transform?: "uppercase" | "lowercase" | "capitalize" | "normal";
  truncate?: boolean;
};

const Text = ({
  children,
  className,
  type = "span",
  weight,
  size,
  align,
  transform,
  truncate,
  ...props
}: TextProps) => {
  // Build className based on props
  const classes = [
    className,
    weight && `font-${weight}`,
    size && `text-${size}`,
    align && `text-${align}`,
    transform && `${transform}`,
    truncate && "truncate",
  ]
    .filter(Boolean)
    .join(" ");

  return createElement(type, { className: classes, ...props }, children);
};
```

### 2. Add Theme Integration

Connect the component to a theme system:

```tsx
import { useTheme } from "@/hooks/useTheme";

const Text = ({ children, className, type = "span", ...props }: TextProps) => {
  const { typography } = useTheme();
  const defaultClass = typography[type] || "";

  return createElement(
    type,
    {
      className: `${defaultClass} ${className || ""}`.trim(),
      ...props,
    },
    children,
  );
};
```

### 3. Add Semantic Color Support

Add support for semantic colors:

```tsx
type TextProps = {
  // Existing props
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
};

const Text = ({
  children,
  className,
  type = "span",
  variant,
  ...props
}: TextProps) => {
  const variantClasses = {
    primary: "text-blue-600",
    secondary: "text-gray-600",
    success: "text-green-600",
    danger: "text-red-600",
    warning: "text-yellow-600",
    info: "text-cyan-600",
  };

  const classes = [className, variant && variantClasses[variant]]
    .filter(Boolean)
    .join(" ");

  return createElement(type, { className: classes, ...props }, children);
};
```

### 4. Add Accessibility Features

Enhance accessibility with consistent ARIA attributes:

```tsx
const Text = ({ children, className, type = "span", ...props }: TextProps) => {
  // Add appropriate ARIA roles based on type
  const ariaProps = {};

  if (type.startsWith("h")) {
    // For headings, ensure they're properly announced
    if (props.id) {
      ariaProps["aria-labelledby"] = props.id;
    }
  }

  // For labels, ensure they're properly connected
  if (type === "label" && !props.htmlFor) {
    console.warn("Text component used as label without htmlFor prop");
  }

  return createElement(
    type,
    {
      className,
      ...ariaProps,
      ...props,
    },
    children,
  );
};
```

## Accessibility Considerations

1. **Semantic HTML**: Use appropriate element types (`h1`, `p`, etc.) to maintain semantic structure

2. **Heading Hierarchy**: Follow proper heading hierarchy (h1 → h2 → h3) for screen readers

3. **Label Association**: When using `type="label"`, always include the `htmlFor` attribute

4. **Text Contrast**: Ensure sufficient contrast between text and background colors

5. **Font Size**: Use appropriate font sizes for readability (minimum 16px for body text)

## Best Practices

1. **Element Selection**: Choose the most semantically appropriate element type for the content

2. **Consistent Typography**: Use the Text component for all text elements to maintain consistency

3. **Responsive Text**: Use fluid typography sizing that adapts to different screen sizes

4. **Heading Structure**: Maintain a logical heading structure for document outline

5. **Minimal Nesting**: Avoid unnecessary nesting of Text components

## Browser Support

This component relies on standard HTML elements and React's createElement function, which are supported in all modern browsers.

## Related Resources

- [MDN Web Docs: HTML Text Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element#text_content)
- [React createElement API](https://react.dev/reference/react/createElement)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/)

## [Return list of components](../../README.md#14-component-list)
