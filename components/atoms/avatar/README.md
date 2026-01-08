# Avatar Component

## Overview

The Avatar component displays user profile images with a fallback view when no image is provided. It's designed for user interfaces where profile pictures are needed, such as user profiles, comments, chat messages, and navigation menus.

## Current Implementation

```jsx
import { Image, View } from '@/components';

import type AvatarProps from './types';
import type { ReactNode } from 'react';

const Avatar = ({ className = '', ...props }: AvatarProps): ReactNode =>
  props.src ? (
    <Image className={'icon-btn rounded-full'.concat(className)} {...props} />
  ) : (
    <View className={'icon-btn'.concat(className)} aria-describedby='Avatar' />
  );

export default Avatar;
```

## Props

The Avatar component inherits all props from the Image component:

| Prop        | Type      | Description                              | Required                | Default |
| ----------- | --------- | ---------------------------------------- | ----------------------- | ------- |
| `src`       | `string`  | URL of the avatar image                  | No                      | -       |
| `alt`       | `string`  | Alternative text for the image           | Yes (when src provided) | -       |
| `width`     | `number`  | Width of the avatar in pixels            | No                      | -       |
| `height`    | `number`  | Height of the avatar in pixels           | No                      | -       |
| `className` | `string`  | Additional CSS classes                   | No                      | `''`    |
| `priority`  | `boolean` | Whether to prioritize loading this image | No                      | `false` |

## Basic Usage

```jsx
import { Avatar } from '@/components';

// With image source
<Avatar
  src="/images/profile.jpg"
  alt="User Profile"
  width={64}
  height={64}
/>

// Fallback (no image)
<Avatar
  className="bg-gray-200"
  width={64}
  height={64}
/>
```

## Limitations

The current implementation has several limitations:

1. **Basic Fallback**: The fallback is an empty container with no visual indicator of a user
2. **No Standardized Sizes**: Must manually specify width and height for each avatar
3. **Limited Accessibility**: Uses improper aria-describedby attribute
4. **No Support for Initials**: Cannot show user initials when no image is available

## Suggested Improvements

### 1. Enhanced Implementation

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
```

### 2. Updated Types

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

## Advanced Usage Examples

### Sized Avatars

```jsx
import { Avatar } from "../..";

function SizedAvatarExample() {
  return (
    <div className="flex items-end gap-4">
      <Avatar size="xs" src="/avatars/user.jpg" alt="Extra Small" />
      <Avatar size="sm" src="/avatars/user.jpg" alt="Small" />
      <Avatar size="md" src="/avatars/user.jpg" alt="Medium" />
      <Avatar size="lg" src="/avatars/user.jpg" alt="Large" />
      <Avatar size="xl" src="/avatars/user.jpg" alt="Extra Large" />
    </div>
  );
}
```

### Initials Fallback

```jsx
import { Avatar } from "../..";

function InitialsAvatarExample() {
  return (
    <div className="flex gap-4">
      <Avatar name="John Doe" size="md" />
      <Avatar name="Jane Smith" size="md" />
      <Avatar name="Alex Johnson" size="md" />
    </div>
  );
}
```

### Icon Fallback

```jsx
import { Avatar } from "../..";

function IconAvatarExample() {
  return (
    <div className="flex gap-4">
      <Avatar size="md" fallbackIcon="user" />
      <Avatar size="md" fallbackIcon="user-circle" />
      <Avatar size="md" fallbackIcon="user-profile" />
    </div>
  );
}
```

### User Card Example

```jsx
import { Avatar } from "../..";
import { Text, View } from "../..";

function UserCard({ user }) {
  return (
    <View className="flex items-center gap-4 p-4 border rounded-lg">
      <Avatar
        src={user.profileImage}
        name={`${user.firstName} ${user.lastName}`}
        size="lg"
      />
      <div>
        <Text type="h3" className="font-bold">
          {user.firstName} {user.lastName}
        </Text>
        <Text type="p" className="text-gray-600">
          {user.role}
        </Text>
      </div>
    </View>
  );
}
```

## Best Practices

1. **Consistent Sizing**: Use the size prop instead of manual width/height for consistent avatars across your application.

2. **Fallback Provision**: Always provide a name for users without profile pictures to generate meaningful initials.

3. **Accessibility**: Ensure alt text accurately describes the user when an image is present.

4. **Loading Optimization**: Use the priority prop for avatars that appear above the fold to improve page loading performance.

5. **Group Styling**: When displaying multiple avatars in a group (e.g., for teams), consider using negative margins or overlapping styles.

## [Return list of components](../../README.md#14-component-list)
