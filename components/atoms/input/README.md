# Input Component

## Overview

The Input component is a simple wrapper around the HTML input element that provides a consistent API for handling input changes. It renames the standard `onChange` prop to `onChangeText` for better semantic clarity and sets secure defaults for form handling.

## Key Features

- **Semantic API**: Uses `onChangeText` instead of `onChange` for clearer intent
- **Secure Defaults**: Automatically sets `autoComplete="off"` unless specified
- **ForwardRef Support**: Easily access the underlying DOM element
- **Full HTML Input Support**: All standard HTML input attributes are supported

## Props

The Input component accepts all standard HTML input attributes, with the following modifications:

- `onChangeText`: Required. Replaces the standard `onChange` prop. Accepts the same function signature as `onChange`
- `autoComplete`: Optional. Defaults to `"off"` if not specified
- `ref`: Optional. Forward ref to the underlying input element

## Usage Examples

### Basic Text Input

```jsx
import { Input } from "../..";
import { useState } from "react";

function BasicInputExample() {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="form-group">
      <label htmlFor="basic-input">Name:</label>
      <Input
        id="basic-input"
        placeholder="Enter your name"
        value={value}
        onChangeText={handleChange}
      />
      <p>Current value: {value}</p>
    </div>
  );
}
```

### Event Handler with Custom Processing

```jsx
import { Input } from "../..";
import { useState } from "react";

function EventHandlerExample() {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value.toUpperCase()); // Custom processing
  };

  return (
    <div className="form-group">
      <label htmlFor="event-input">Enter text (will be uppercase):</label>
      <Input id="event-input" value={value} onChangeText={handleChange} />
    </div>
  );
}
```

### Email Input with Validation

```jsx
import { Input } from "../..";
import { useState } from "react";

function EmailInputExample() {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(true);

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setIsValid(value === "" || /\S+@\S+\.\S+/.test(value));
  };

  return (
    <div className="form-group">
      <label htmlFor="email-input">Email:</label>
      <Input
        id="email-input"
        type="email"
        placeholder="user@example.com"
        value={email}
        onChangeText={handleChange}
        aria-invalid={!isValid}
      />
      {!isValid && (
        <p className="error-message">Please enter a valid email address</p>
      )}
    </div>
  );
}
```

### Password Input

```jsx
import { Input } from "../..";
import { useState } from "react";

function PasswordInputExample() {
  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  return (
    <div className="form-group">
      <label htmlFor="password-input">Password:</label>
      <Input
        id="password-input"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChangeText={handleChange}
        autoComplete="current-password"
      />
      <p className="help-text">
        Password strength: {password.length > 8 ? "Strong" : "Weak"}
      </p>
    </div>
  );
}
```

### Using Refs for Focus Management

```jsx
import { Input } from "../..";
import { useRef, useEffect } from "react";

function InputWithRef() {
  const inputRef = useRef(null);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  };

  return (
    <div className="form-group">
      <label htmlFor="ref-input">Ref controlled input:</label>
      <Input
        id="ref-input"
        ref={inputRef}
        placeholder="Click buttons to interact"
        onChangeText={() => {}} // Required prop
      />
      <button type="button" onClick={focusInput}>
        Focus Input
      </button>
      <button type="button" onClick={clearInput}>
        Clear & Focus
      </button>
    </div>
  );
}
```

## Implementation Details

The Input component is a lightweight wrapper that:

1. **Prop Renaming**: Maps `onChangeText` to the standard `onChange` event handler
2. **Secure Defaults**: Sets `autoComplete="off"` by default to prevent browser autocomplete unless explicitly enabled
3. **Ref Forwarding**: Uses `forwardRef` to provide access to the underlying input element
4. **Type Safety**: Provides full TypeScript support with proper type definitions
5. **HTML Compatibility**: Passes through all standard HTML input attributes

## API Reference

```tsx
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  onChangeText: InputHTMLAttributes<HTMLInputElement>["onChange"];
  ref?: Ref<HTMLInputElement>;
}
```

The component accepts:

- All standard HTML input attributes (`type`, `placeholder`, `disabled`, `required`, etc.)
- `onChangeText`: Required. Standard React change event handler
- `autoComplete`: Defaults to `"off"` if not provided

## Accessibility Best Practices

Since this component passes through all HTML input attributes, you can use standard accessibility practices:

1. **Associate with Labels**: Always provide labels for inputs

   ```jsx
   <label htmlFor="username">Username:</label>
   <Input id="username" onChangeText={handleChange} />
   ```

2. **Error States**: Use ARIA attributes for validation feedback

   ```jsx
   <Input
     id="email"
     type="email"
     onChangeText={handleChange}
     aria-invalid={hasError}
     aria-describedby={hasError ? "email-error" : undefined}
   />;
   {
     hasError && <p id="email-error">Please enter a valid email</p>;
   }
   ```

3. **Required Fields**: Mark required inputs appropriately

   ```jsx
   <Input id="password" type="password" required onChangeText={handleChange} />
   ```

## Browser Support

This component is compatible with all modern browsers, leveraging standard HTML input elements and React event handling.

## Related Resources

- [React Forms Documentation](https://legacy.reactjs.org/docs/forms.html)
- [MDN Input Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)
- [WAI-ARIA Practices for Forms](https://www.w3.org/WAI/ARIA/apg/patterns/forms/)
- [React Hooks API Reference](https://react.dev/reference/react)

## TypeScript Usage

The component provides full TypeScript support:

```tsx
import { Input } from "../..";
import { useState, ChangeEvent } from "react";

function TypedExample() {
  const [value, setValue] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <Input
      type="text"
      value={value}
      onChangeText={handleChange}
      placeholder="Type something..."
      required
    />
  );
}
```

## Troubleshooting

### Common Issues

1. **Missing `onChangeText` prop**: The component requires `onChangeText` instead of `onChange`
2. **AutoComplete behavior**: By default, `autoComplete` is set to `"off"`. Override this if you need browser autocomplete
3. **Ref access**: Use `useRef<HTMLInputElement>` for proper TypeScript support when accessing the input element

### Migration from Standard Input

If migrating from a standard HTML input:

```tsx
// Before (standard input)
<input onChange={handleChange} value={value} />

// After (Input component)
<Input onChangeText={handleChange} value={value} />
```

## [Return list of components](../../README.md#14-component-list)
