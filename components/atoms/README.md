# Atomic Components

This directory contains foundational UI components that serve as the building blocks for more complex components and interfaces.

## Table of Contents

- [Button Component](#button-component)
- [Text Component](#text-component)
- [Input Component](#input-component)
- [Icon Component](#icon-component)
- [Avatar Component](#avatar-component)

---

## Button Component

### Overview

The Button component provides a customizable button element with support for various states including loading and disabled. It handles onClick actions and ensures proper accessibility attributes.

### Props

| Prop          | Type                                   | Description                                 | Required | Default    |
| ------------- | -------------------------------------- | ------------------------------------------- | -------- | ---------- |
| `children`    | `string \| ReactNode`                  | Content of the button                       | Yes      | -          |
| `action`      | `MouseEventHandler<HTMLButtonElement>` | Function to call when button is clicked     | Yes      | -          |
| `className`   | `string`                               | Additional CSS classes                      | No       | `''`       |
| `disabled`    | `boolean`                              | Whether the button is disabled              | No       | `false`    |
| `loading`     | `boolean`                              | Whether to show a loading state             | No       | `false`    |
| `styleText`   | `string`                               | Additional CSS classes for the text content | No       | `''`       |
| `type`        | `'button' \| 'submit' \| 'reset'`      | HTML button type                            | No       | `'button'` |
| `description` | `string`                               | Description for aria-describedby            | No       | -          |

All standard HTML button attributes are also supported.

### Usage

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

### Loading State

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

### Implementation Details

The Button component wraps the native HTML button element with additional functionality:

- String children are automatically wrapped in a Text component
- Adds appropriate ARIA attributes for accessibility
- Handles disabled and loading states
- Provides automatic labeling based on content

---

## Text Component

### Overview

The Text component is a versatile text renderer that can create various text elements (h1-h6, p, span, etc.) from a single component. It uses React's createElement to dynamically generate the appropriate HTML element.

### Props

| Prop        | Type                  | Description                                                            | Required | Default  |
| ----------- | --------------------- | ---------------------------------------------------------------------- | -------- | -------- |
| `children`  | `string \| ReactNode` | Text content                                                           | Yes      | -        |
| `className` | `string`              | Additional CSS classes                                                 | No       | -        |
| `type`      | `enum TextPropsType`  | HTML element to render                                                 | No       | `'span'` |
| `htmlFor`   | `string`              | For label elements, specifies which form element the label is bound to | No       | -        |

### Supported Text Types

- `h1`, `h2`, `h3`, `h4`, `h5`, `h6` - Headings
- `p` - Paragraph
- `pre` - Preformatted text
- `label` - Form label
- `legend` - Fieldset legend
- `span` - Inline text
- `textarea` - Multiline text input

### Usage

```jsx
import { Text } from "../..";

function TextExample() {
  return (
    <>
      <Text type="h1" className="text-2xl font-bold">
        This is a heading
      </Text>
      <Text type="p" className="mt-2">
        This is a paragraph of text.
      </Text>
      <Text className="text-blue-500">This is a default span element.</Text>
      <Text type="label" htmlFor="username">
        Username:
      </Text>
    </>
  );
}
```

### Implementation Details

The Text component uses React's createElement function to dynamically generate the appropriate HTML element based on the type prop:

```jsx
const Text = ({ children, className, type = 'span', ...props }: TextProps) =>
  createElement(type, { className, ...props }, children);
```

This approach provides a consistent API for creating different text elements while maintaining proper semantics.

---

## Input Component

### Overview

The Input component is a wrapper around the native HTML input element with enhanced handling for different input types and change events.

### Props

| Prop           | Type                                                                                       | Description                                               | Required | Default |
| -------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------- | -------- | ------- |
| `onChangeText` | `MouseEventHandler \| ChangeEventHandler \| Dispatch<SetStateAction<string \| undefined>>` | Handler for input changes                                 | No       | -       |
| `type`         | `string`                                                                                   | Input type (text, email, password, checkbox, radio, etc.) | No       | -       |
| `defaultValue` | `string \| number`                                                                         | Initial value                                             | No       | -       |
| `ref`          | `Ref<HTMLInputElement>`                                                                    | Ref to access the input element                           | No       | -       |

All standard HTML input attributes are also supported, except `defaultValue` which has a custom implementation.

### Usage

```jsx
import { Input } from "../..";
import { useState } from "react";

function InputExample() {
  const [value, setValue] = useState("");

  return (
    <div>
      <Input
        type="text"
        placeholder="Enter your name"
        onChangeText={setValue}
        value={value}
        className="border p-2 rounded"
      />
      <p>Current value: {value}</p>
    </div>
  );
}
```

### Checkbox Example

```jsx
import { Input } from "../..";
import { useState } from "react";

function CheckboxExample() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <Input
        type="checkbox"
        onChangeText={(e) => setIsChecked(e.target.checked)}
        checked={isChecked}
      />
      <span>I agree to the terms</span>
      <p>Status: {isChecked ? "Agreed" : "Not agreed"}</p>
    </div>
  );
}
```

### Implementation Details

The Input component handles different input types with appropriate event handlers:

- Radio buttons use `onClick` event
- Checkboxes use `onChange` event
- Other inputs use `onChange` event

This ensures the component works correctly with all input types while maintaining a consistent API.

---

## Icon Component

### Overview

The Icon component renders icons from different icon libraries, with support for various sizes and styles. It primarily supports Font Awesome and Boxicons.

### Props

| Prop        | Type                                           | Description                                | Required | Default |
| ----------- | ---------------------------------------------- | ------------------------------------------ | -------- | ------- |
| `name`      | `string`                                       | Icon name or formatted string with details | Yes      | -       |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2x'` | Icon size                                  | No       | `'md'`  |
| `className` | `string`                                       | Additional CSS classes                     | No       | -       |
| `source`    | `'fa' \| 'bx'`                                 | Icon library to use                        | No       | `'fa'`  |

### Icon Name Format

The component supports a flexible naming convention:

- Simple: `"home"` - Uses default source (fa) and type (solid)
- Detailed: `"home:fa:brands:lg"` - Format: `name:source:type:size`

### Supported Icon Sources

- `fa` - Font Awesome
- `bx` - Boxicons

### Supported Icon Types

- `solid` - Solid icons (default)
- `logo` - Logo icons
- `brands` - Brand icons
- `regular` - Regular/outline icons

### Usage

#### Basic Usage

```jsx
import { Icon } from "../..";

function IconExample() {
  return (
    <div className="flex gap-4">
      <Icon name="home" />
      <Icon name="user" size="lg" />
      <Icon name="cog" className="text-blue-500" />
    </div>
  );
}
```

#### Using Different Icon Libraries and Styles

```jsx
import { Icon } from "../..";

function IconVariationsExample() {
  return (
    <div className="flex gap-4">
      {/* Font Awesome solid icon */}
      <Icon name="heart:fa:solid:lg" />

      {/* Font Awesome brands icon */}
      <Icon name="github:fa:brands:lg" />

      {/* Boxicons icon */}
      <Icon name="home:bx" />
    </div>
  );
}
```

### Implementation Details

The Icon component parses the name string to determine the source, type, and size:

1. If the name contains colons (`:`), it parses them as `name:source:type:size`
2. Based on the source, it generates the appropriate class names
3. For Font Awesome, it uses classes like `fa-solid fa-lg fa-home`
4. For Boxicons, it uses classes like `bx bxs-home`

The component renders an `<i>` element with the appropriate classes to display the icon.

---

## Avatar Component

### Overview

The Avatar component displays user or entity profile images with a fallback to an empty container when no image is provided. It's designed for user profiles, comments, chats, and any UI element that represents a user.

### Props

The Avatar component inherits all props from the Image component, which in turn inherits from Next.js's Image component:

| Prop        | Type      | Description                    | Required                   | Default |
| ----------- | --------- | ------------------------------ | -------------------------- | ------- |
| `src`       | `string`  | URL of the avatar image        | No                         | -       |
| `alt`       | `string`  | Alternative text for the image | Yes (when src is provided) | -       |
| `width`     | `number`  | Width of the avatar in pixels  | No                         | -       |
| `height`    | `number`  | Height of the avatar in pixels | No                         | -       |
| `className` | `string`  | Additional CSS classes         | No                         | `''`    |
| `priority`  | `boolean` | Whether to prioritize loading  | No                         | `false` |
| `...`       | `...`     | Other Next.js Image props      | No                         | -       |

### Usage

#### Basic Avatar

```jsx
import { Avatar } from "../..";

function BasicAvatarExample() {
  return (
    <Avatar
      src="/images/avatars/user-1.jpg"
      alt="John Doe"
      width={50}
      height={50}
    />
  );
}
```

#### Fallback Avatar

```jsx
import { Avatar } from "../..";

function FallbackAvatarExample() {
  return (
    <div className="flex gap-4 items-center">
      <Avatar className="bg-gray-200 w-12 h-12" alt="Empty Avatar" />
      <span>User hasn't uploaded a profile picture</span>
    </div>
  );
}
```

#### Size Variations

```jsx
import { Avatar } from "../..";

function AvatarSizesExample() {
  return (
    <div className="flex gap-4 items-end">
      <Avatar
        src="/images/avatars/user-1.jpg"
        alt="Small Avatar"
        width={32}
        height={32}
        className="border-2 border-blue-500"
      />
      <Avatar
        src="/images/avatars/user-2.jpg"
        alt="Medium Avatar"
        width={48}
        height={48}
        className="border-2 border-green-500"
      />
      <Avatar
        src="/images/avatars/user-3.jpg"
        alt="Large Avatar"
        width={64}
        height={64}
        className="border-2 border-purple-500"
      />
    </div>
  );
}
```

### Implementation Details

The Avatar component is a simple wrapper around either the Image component (when src is provided) or a View component (when no src is provided):

```jsx
const Avatar = ({ className = '', ...props }: AvatarProps): ReactNode =>
  props.src ? (
    <Image className={'icon-btn rounded-full'.concat(className)} {...props} />
  ) : (
    <View className={'icon-btn'.concat(className)} aria-describedby='Avatar' />
  );
```

### Review and Improvement Suggestions

The current implementation has several limitations that could be addressed:

1. **Missing Fallback Content**: The fallback view doesn't include any content (like initials or a default user icon).

2. **Limited Styling Options**: There's no built-in way to set the avatar size beyond manually setting width and height.

3. **Accessibility Issues**: The fallback avatar has `aria-describedby='Avatar'` but no corresponding element with that ID.

4. **String Concatenation**: Using `.concat()` for className is less common than template literals or the `clsx`/`classnames` library.

### Improved Implementation

```jsx
import { Icon, Image, View } from '@/components';
import type { ReactNode } from 'react';
import type AvatarProps from './types';

const sizeMap = {
  xs: { width: 24, height: 24, iconSize: 'xs' },
  sm: { width: 32, height: 32, iconSize: 'sm' },
  md: { width: 48, height: 48, iconSize: 'md' },
  lg: { width: 64, height: 64, iconSize: 'lg' },
  xl: { width: 96, height: 96, iconSize: 'xl' }
};

const Avatar = ({
  className = '',
  size = 'md',
  name,
  src,
  fallbackIcon = 'user',
  ...props
}: AvatarProps): ReactNode => {
  const { width, height, iconSize } = sizeMap[size] || sizeMap.md;

  // Set default width/height based on size if not provided
  const imageProps = {
    width: props.width || width,
    height: props.height || height,
    ...props
  };

  // Combine classes
  const avatarClass = `avatar avatar-${size} ${className}`;

  if (src) {
    return (
      <Image
        className={`${avatarClass} rounded-full object-cover`}
        src={src}
        alt={props.alt || (name ? `Avatar for ${name}` : 'Avatar')}
        {...imageProps}
      />
    );
  }

  // Display initials if name is provided
  if (name) {
    const initials = name
      .split(' ')
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <View
        className={`${avatarClass} rounded-full bg-gray-200 flex items-center justify-center`}
        role="img"
        aria-label={`Avatar for ${name}`}
        style={{ width: imageProps.width, height: imageProps.height }}
      >
        <span className="text-gray-600 font-medium">
          {initials}
        </span>
      </View>
    );
  }

  // Fallback to icon
  return (
    <View
      className={`${avatarClass} rounded-full bg-gray-200 flex items-center justify-center`}
      role="img"
      aria-label="Avatar"
      style={{ width: imageProps.width, height: imageProps.height }}
    >
      <Icon name={fallbackIcon} size={iconSize} className="text-gray-500" />
    </View>
  );
};

export default Avatar;
```

### Updated Types

```typescript
import type { ImageProps } from "../image/types";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

type AvatarProps = Omit<ImageProps, "size"> & {
  size?: AvatarSize;
  name?: string; // For generating initials
  fallbackIcon?: string; // Icon to use when no src or name is provided
};

export default AvatarProps;
```

With these improvements, the Avatar component would support:

- Predefined sizes (xs, sm, md, lg, xl)
- Fallback to user initials when name is provided but no image
- Fallback to an icon when neither image nor name is available
- Better accessibility with proper ARIA attributes
- More consistent sizing through a size map
