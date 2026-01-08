# Image Component

## Overview

The Image component is a wrapper around Next.js's Image component that provides sensible defaults for image sizing, quality, and loading behavior. It simplifies the implementation of optimized, responsive images throughout your application while maintaining consistent sizing.

## Props

| Prop        | Type                          | Description                       | Required | Default               |
| ----------- | ----------------------------- | --------------------------------- | -------- | --------------------- |
| `src`       | `string`                      | Image source URL or path          | Yes      | -                     |
| `alt`       | `string`                      | Alternative text for the image    | Yes      | -                     |
| `width`     | `number`                      | Width of the image in pixels      | No       | From `imageSizes` map |
| `height`    | `number`                      | Height of the image in pixels     | No       | From `imageSizes` map |
| `quality`   | `number`                      | Image quality (1-100)             | No       | `100`                 |
| `loading`   | `'lazy' \| 'eager'`           | Loading behavior                  | No       | `'eager'`             |
| `decoding`  | `'sync' \| 'async' \| 'auto'` | Image decoding hint               | No       | `'async'`             |
| `priority`  | `boolean`                     | True if image should be preloaded | No       | `false`               |
| `className` | `string`                      | CSS classes                       | No       | -                     |

Plus all other props from Next.js Image component.

## Usage Examples

### Basic Usage

```jsx
import { Image } from "../..";

function BasicImageExample() {
  return (
    <div className="flex items-center gap-4">
      {/* Basic image with required props */}
      <Image src="/images/profile.jpg" alt="User profile" />
    </div>
  );
}
```

### With Custom Dimensions

```jsx
import { Image } from "../..";

function CustomSizedImageExample() {
  return (
    <div className="flex items-center gap-4">
      {/* Custom width and height */}
      <Image
        src="/images/hero.jpg"
        alt="Hero image"
        width={1200}
        height={600}
      />

      {/* Square image */}
      <Image
        src="/images/avatar.jpg"
        alt="User avatar"
        width={200}
        height={200}
      />
    </div>
  );
}
```

### With Priority Loading

```jsx
import { Image } from "../..";

function PriorityImageExample() {
  return (
    <div className="hero-section">
      {/* Priority image (LCP) */}
      <Image
        src="/images/hero.jpg"
        alt="Hero image"
        priority
        className="w-full h-auto"
      />
    </div>
  );
}
```

### With Responsive Styling

```jsx
import { Image } from "../..";

function ResponsiveImageExample() {
  return (
    <div className="container mx-auto">
      {/* Responsive image */}
      <Image
        src="/images/banner.jpg"
        alt="Banner image"
        className="w-full h-auto rounded-lg shadow-md"
      />
    </div>
  );
}
```

### As Part of a Card

```jsx
import { Image } from "../..";

function ImageCardExample() {
  return (
    <div className="card max-w-sm rounded overflow-hidden shadow-lg">
      <Image src="/images/product.jpg" alt="Product image" className="w-full" />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">Product Name</div>
        <p className="text-gray-700 text-base">
          Product description goes here.
        </p>
      </div>
    </div>
  );
}
```

## Implementation Details

The Image component:

1. **Wraps Next.js Image**: Utilizes Next.js's Image component for optimized image loading
2. **Default Dimensions**: Uses a predefined map of sizes when width/height are not provided
3. **Cascading Dimensions**: If only height is provided, width will match it for square images
4. **Performance Settings**: Sets defaults for quality, decoding, and loading strategy

### Current Size Mapping

The component uses a size mapping (`imageSizes`) from the types file which defines standard dimensions for different sizes:

```typescript
// Example imageSizes mapping (actual values may differ)
export const imageSizes = {
  xs: 24,
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
  "2x": 128,
};
```

## Suggested Improvements

### 1. Fixing Props Order

The current implementation sets defaults and then spreads props, which means user-provided values will override the component's defaults. This should be reversed:

```jsx
const Image = (props: ImageProps): ReactNode => {
  const defaultSize = imageSizes['md']; // Or from theme

  return (
    <Img
      {...props}
      height={props.height ?? defaultSize}
      width={props.width ?? props.height ?? defaultSize}
      quality={props.quality ?? 100}
      decoding={props.decoding ?? 'async'}
      loading={props.loading ?? 'eager'}
    />
  );
};
```

### 2. Add Support for Placeholder Images

Next.js supports blur placeholders for a better loading experience:

```jsx
const Image = (props: ImageProps): ReactNode => {
  return (
    <Img
      placeholder={props.blurDataURL ? 'blur' : 'empty'}
      {...props}
      // Rest of implementation
    />
  );
};
```

## Accessibility Considerations

1. **Always Include Alt Text**: Every image should have descriptive `alt` text that explains its content and purpose
   - For decorative images, use `alt=""` (empty string) rather than omitting the attribute
   - For complex images, provide detailed descriptions

2. **Avoid Text in Images**: When possible, use actual text with styling rather than text embedded in images

3. **Consider Reduced Motion**: For animated images, respect user preferences for reduced motion

4. **Contrast Ratios**: Ensure sufficient contrast between image content and background

5. **Caption Support**: For important images, consider adding figcaption elements in your implementation

## Best Practices

1. **Optimize Image Size**: Use appropriately sized images for the display context
   - Use Next.js's responsive sizing or `fill` mode with `sizes` prop for responsive layouts

2. **Use Correct Image Format**:
   - JPEG/JPG: Photos and complex images with many colors
   - PNG: Images requiring transparency
   - WebP: Modern format with better compression (with fallbacks)
   - SVG: For icons, logos, and simple illustrations

3. **Priority Loading**: Use the `priority` prop for above-the-fold images that contribute to LCP (Largest Contentful Paint)

4. **Lazy Loading**: Let non-critical images use the default lazy loading behavior

5. **Aspect Ratio**: Maintain consistent aspect ratios to prevent layout shifts during loading

6. **Placeholders**: Consider using blur placeholders for large images to improve perceived performance

## Browser Support

This component relies on Next.js's Image component, which is supported in all modern browsers. The component automatically handles:

- Modern image formats with appropriate fallbacks
- Responsive image loading with srcset
- Lazy loading for improved performance

## Related Resources

- [Next.js Image Documentation](https://nextjs.org/docs/pages/api-reference/components/image)
- [Web Accessibility Image Guidelines](https://www.w3.org/WAI/tutorials/images/)
- [Core Web Vitals and Images](https://web.dev/articles/optimize-lcp)

## [Return list of components](../../README.md#14-component-list)
