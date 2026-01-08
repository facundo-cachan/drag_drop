# Icon Component

## Overview

The Icon component is a versatile icon renderer that supports multiple icon libraries, including Font Awesome and Boxicons. It provides a flexible naming convention and size options to simplify icon usage throughout your application.

## Current Implementation

```jsx
import { IconSources, IconTypes } from './types';

import type { ReactNode } from 'react';
import type IconProps from './types';

const Icon = ({ name, size, className, ...props }: IconProps): ReactNode => {
  const { icon } = { icon: 'md' }; // useTheme();
  let s = size ?? icon;
  let source = 'fa';
  let type = IconTypes[0];

  if (name.includes(':')) {
    const i = name.split(':');
    name = i[0] ?? 'question-mark';
    source = i[1] as keyof typeof IconSources;
    type = i[2];
    s = i[3] ?? icon;
  }

  switch (source) {
    case 'fa':
      return (
        <i
          {...props}
          className={[`${source}-${type}`, `${source}-${s}`, `${source}-${name}`, className].join(
            ' '
          )}
        />
      );
    default:
      // case 'bx':
      return <i {...props} className={[source, `bx${type}-${name}`, className].join(' ')} />;
  }
};
```

## Props

| Prop        | Type                                           | Description                                     | Required | Default |
| ----------- | ---------------------------------------------- | ----------------------------------------------- | -------- | ------- |
| `name`      | `string`                                       | Icon name or formatted string with icon details | Yes      | -       |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2x'` | Icon size                                       | No       | `'md'`  |
| `className` | `string`                                       | Additional CSS classes                          | No       | -       |
| `source`    | `'fa' \| 'bx'`                                 | Icon library to use                             | No       | `'fa'`  |

Any additional props are passed to the rendered `<i>` element.

## Icon Name Format

The component supports two formats for the `name` prop:

### 1. Simple Format

Just the icon name, which uses default values for source and type:

```jsx
<Icon name="home" />
```

### 2. Extended Format

A colon-separated string that specifies icon details:

```jsx
<Icon name="home:fa:solid:lg" />
```

The extended format follows this pattern:
`iconName:iconSource:iconType:iconSize`

- **iconName**: The name of the icon (e.g., "home", "user", "search")
- **iconSource**: The icon library (`fa` for Font Awesome, `bx` for Boxicons)
- **iconType**: The icon style/type (e.g., `solid`, `regular`, `brands`)
- **iconSize**: The size of the icon (`xs`, `sm`, `md`, `lg`, `xl`, `2x`)

## Usage Examples

### Basic Usage

```jsx
import { Icon } from "../..";

function BasicIconExample() {
  return (
    <div className="flex items-center gap-4">
      {/* Default icon (Font Awesome solid) */}
      <Icon name="home" />

      {/* With custom size */}
      <Icon name="user" size="lg" />

      {/* With custom className */}
      <Icon name="cog" className="text-blue-500" />
    </div>
  );
}
```

### Different Icon Libraries

```jsx
import { Icon } from "../..";

function IconLibrariesExample() {
  return (
    <div className="flex items-center gap-4">
      {/* Font Awesome icon */}
      <Icon name="heart:fa:solid" />

      {/* Boxicons icon */}
      <Icon name="home:bx" />
    </div>
  );
}
```

### Icon Types

```jsx
import { Icon } from "../..";

function IconTypesExample() {
  return (
    <div className="flex items-center gap-4">
      {/* Solid icon */}
      <Icon name="star:fa:solid" />

      {/* Regular/outline icon */}
      <Icon name="star:fa:regular" />

      {/* Brand icon */}
      <Icon name="github:fa:brands" />
    </div>
  );
}
```

### Icon Sizes

```jsx
import { Icon } from "../..";

function IconSizesExample() {
  return (
    <div className="flex items-end gap-4">
      <Icon name="star" size="xs" />
      <Icon name="star" size="sm" />
      <Icon name="star" size="md" />
      <Icon name="star" size="lg" />
      <Icon name="star" size="xl" />
      <Icon name="star" size="2x" />
    </div>
  );
}
```

### With Colors and Animation

```jsx
import { Icon } from "../..";

function StyledIconsExample() {
  return (
    <div className="flex gap-4">
      <Icon name="heart" className="text-red-500" />
      <Icon name="star" className="text-yellow-500" />
      <Icon name="check-circle" className="text-green-500" />
      <Icon name="spinner:fa:solid" className="text-blue-500 animate-spin" />
    </div>
  );
}
```

## Implementation Details

The Icon component:

1. **Parses Icon String**: It can parse colon-separated strings to extract icon name, source, type, and size
2. **Supports Multiple Libraries**: Renders icons from different libraries (Font Awesome and Boxicons)
3. **Default Values**: Uses sensible defaults (`fa` source, `solid` type, `md` size)
4. **Class Generation**: Creates the appropriate CSS classes for the selected icon library

## Suggested Improvements

### 1. Theme Integration

```jsx
import { useTheme } from '@/hooks/useTheme';

const Icon = ({ name, size, className, ...props }: IconProps): ReactNode => {
  const { iconSize } = useTheme(); // Get default size from theme
  let iconName = name;
  let iconSource = 'fa';
  let iconType = 'solid';
  let iconSize = size ?? iconSize ?? 'md';

  // Parse extended format
  if (name.includes(':')) {
    const parts = name.split(':');
    iconName = parts[0] || 'question-mark';
    iconSource = parts[1] || 'fa';
    iconType = parts[2] || 'solid';
    iconSize = parts[3] || iconSize;
  }

  // Rest of implementation...
};
```

### 2. Better Error Handling

```jsx
const Icon = ({ name, size, className, ...props }: IconProps): ReactNode => {
  // ...existing code...

  // Validate icon name
  if (!name || typeof name !== 'string') {
    console.warn('Invalid icon name provided to Icon component');
    return <i className="icon-error" aria-hidden="true" />;
  }

  // ...rest of implementation...
};
```

### 3. Better Type Safety

```tsx
type IconSource = "fa" | "bx";
type IconType = "solid" | "regular" | "brands" | "logo";
type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2x";

interface IconOptions {
  name: string;
  source?: IconSource;
  type?: IconType;
  size?: IconSize;
}

// Type-safe icon component
const Icon = ({ options, className, ...props }: IconProps): ReactNode => {
  const {
    name,
    source = "fa",
    type = "solid",
    size = "md",
  } = typeof options === "string" ? parseIconString(options) : options;

  // Rest of implementation...
};

// Helper function to parse icon string
function parseIconString(iconString: string): IconOptions {
  const defaults = {
    name: "question-mark",
    source: "fa",
    type: "solid",
    size: "md",
  };

  if (!iconString.includes(":")) {
    return { ...defaults, name: iconString };
  }

  const parts = iconString.split(":");
  return {
    name: parts[0] || defaults.name,
    source: (parts[1] || defaults.source) as IconSource,
    type: (parts[2] || defaults.type) as IconType,
    size: (parts[3] || defaults.size) as IconSize,
  };
}
```

## Accessibility Considerations

- Use `aria-hidden="true"` for decorative icons that don't convey meaning
- For semantic icons, provide appropriate `aria-label` or text alternative
- Ensure sufficient color contrast for icons used to convey information
- Avoid using icons as the sole means of conveying important information

## Best Practices

1. **Consistent Library**: Try to use a single icon library throughout your application for consistency.

2. **Size Appropriately**: Choose appropriate icon sizes based on their context and importance.

3. **Maintain Meaning**: Ensure icons are recognizable and semantically appropriate for their function.

4. **Combine with Text**: For important actions, combine icons with text labels for clarity.

5. **Color Usage**: Use color to enhance meaning, not as the sole means of conveying information.

## Browser Support

This component relies on Font Awesome and/or Boxicons libraries, which are supported in all modern browsers. Make sure to include the necessary CSS for these libraries in your project.

## Related Resources

- [Font Awesome Documentation](https://fontawesome.com/docs)
- [Boxicons Documentation](https://boxicons.com/)

## [Return list of components](../../README.md#14-component-list)
