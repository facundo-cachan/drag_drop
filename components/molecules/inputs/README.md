# Input Components

This directory contains enhanced input components that extend the basic functionality of form elements with additional features and styling.

## Table of Contents

- [CheckBox Component](#checkbox-component)
- [Icon Input Component](#icon-input-component)
- [Date Input Component](#date-input-component)

---

## CheckBox Component

### Overview

The CheckBox component provides an enhanced checkbox or radio button with a label. The component handles proper spacing, styling, and alignment between the input and its label.

### Features

- Supports both checkbox and radio input types
- Customizable size options for the input
- Flexible label positioning with automatic spacing
- Inherits all standard HTML input attributes
- Accessible design with proper label association

### Props

| Prop         | Type                                               | Description                                      | Required | Default |
| ------------ | -------------------------------------------------- | ------------------------------------------------ | -------- | ------- |
| `label`      | `string`                                           | Text label associated with the checkbox          | Yes      | -       |
| `type`       | `'checkbox' \| 'radio'`                            | Input type (checkbox or radio button)            | Yes      | -       |
| `size`       | `3 \| 5 \| 8 \| 14`                                | Size of the checkbox in Tailwind size units      | No       | `5`     |
| `className`  | `string`                                           | Additional CSS classes for the container         | No       | `''`    |
| `labelStyle` | `string`                                           | Additional CSS classes for the label             | No       | `''`    |
| `id`         | `string`                                           | ID for the input (recommended for accessibility) | Yes      | -       |
| `name`       | `string`                                           | Name attribute for the input                     | Yes      | -       |
| `checked`    | `boolean`                                          | Whether the input is checked                     | No       | -       |
| `onChange`   | `(e: React.ChangeEvent<HTMLInputElement>) => void` | Function called when input state changes         | Yes      | -       |

All standard HTML input props are also supported.

### Usage

#### Basic Checkbox

```jsx
import { CheckBox } from "../..";

function FormExample() {
  const [isChecked, setIsChecked] = useState(false);

  const handleChange = (e) => {
    setIsChecked(e.target.checked);
  };

  return (
    <CheckBox
      id="terms"
      name="terms"
      label="I accept the terms and conditions"
      type="checkbox"
      checked={isChecked}
      onChange={handleChange}
    />
  );
}
```

#### Radio Button Group

```jsx
import { CheckBox } from "../..";

function RadioGroupExample() {
  const [selectedOption, setSelectedOption] = useState("option1");

  const handleChange = (e) => {
    setSelectedOption(e.target.value);
  };

  return (
    <div className="space-y-2">
      <CheckBox
        id="option1"
        name="options"
        value="option1"
        label="Option 1"
        type="radio"
        checked={selectedOption === "option1"}
        onChange={handleChange}
      />

      <CheckBox
        id="option2"
        name="options"
        value="option2"
        label="Option 2"
        type="radio"
        checked={selectedOption === "option2"}
        onChange={handleChange}
      />

      <CheckBox
        id="option3"
        name="options"
        value="option3"
        label="Option 3"
        type="radio"
        checked={selectedOption === "option3"}
        onChange={handleChange}
      />
    </div>
  );
}
```

#### Custom Sizing

```jsx
import { CheckBox } from "../..";

function CustomSizeExample() {
  return (
    <div className="space-y-4">
      <CheckBox
        id="small"
        name="size-demo"
        label="Small checkbox (size 3)"
        type="checkbox"
        size={3}
      />

      <CheckBox
        id="medium"
        name="size-demo"
        label="Medium checkbox (size 5 - default)"
        type="checkbox"
        size={5}
      />

      <CheckBox
        id="large"
        name="size-demo"
        label="Large checkbox (size 8)"
        type="checkbox"
        size={8}
      />

      <CheckBox
        id="xlarge"
        name="size-demo"
        label="Extra large checkbox (size 14)"
        type="checkbox"
        size={14}
      />
    </div>
  );
}
```

#### Custom Styling

```jsx
import { CheckBox } from "../..";

function CustomStyledExample() {
  return (
    <CheckBox
      id="custom"
      name="custom"
      label="Custom styled checkbox"
      type="checkbox"
      className="bg-gray-100 p-3 rounded-lg"
      labelStyle="font-bold text-blue-600"
    />
  );
}
```

### Accessibility

- Always provide a unique `id` for each checkbox that matches the `htmlFor` attribute of the label
- Ensure form controls have associated labels
- Group related checkboxes or radio buttons with proper fieldset and legend elements
- Test keyboard navigation (Tab to focus, Space to toggle)

---

## Icon Input Component

### Overview

The Icon Input component enhances text inputs with icon buttons on either side. This component is useful for search fields, password inputs with visibility toggles, and other interactive form elements.

### Features

- Support for left and/or right icon buttons
- Custom action handlers for icon button clicks
- Inherits all standard HTML input props
- Responsive design with proper spacing
- Styled with CSS for consistent appearance

### Props

| Prop               | Type                                               | Description                                | Required             | Default        |
| ------------------ | -------------------------------------------------- | ------------------------------------------ | -------------------- | -------------- |
| `left`             | `string`                                           | Icon name for the left icon button         | No                   | -              |
| `right`            | `string`                                           | Icon name for the right icon button        | No                   | -              |
| `onPressLeftIcon`  | `() => void`                                       | Function called when left icon is clicked  | No                   | Alert function |
| `onPressRightIcon` | `() => void`                                       | Function called when right icon is clicked | No                   | Alert function |
| `className`        | `string`                                           | Additional CSS classes for the container   | No                   | `''`           |
| `type`             | `string`                                           | Input type (text, password, email, etc.)   | No                   | `'text'`       |
| `placeholder`      | `string`                                           | Placeholder text for the input             | No                   | -              |
| `value`            | `string`                                           | Current value of the input                 | Yes (for controlled) | -              |
| `onChangeText`     | `(e: React.ChangeEvent<HTMLInputElement>) => void` | Function called when input value changes   | Yes (for controlled) | -              |

All standard HTML input props are also supported.

### Usage

#### Search Input with Clear Button

```jsx
import { useState } from "react";
import { InputIcon } from "../..";

function SearchExample() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClear = () => {
    setSearchTerm("");
  };

  const handleSearch = () => {
    console.log("Searching for:", searchTerm);
    // Perform search action
  };

  return (
    <InputIcon
      left="search" // Icon name for search
      right="close" // Icon name for clear
      onPressLeftIcon={handleSearch}
      onPressRightIcon={handleClear}
      type="text"
      placeholder="Search..."
      value={searchTerm}
      onChangeText={handleChange}
      className="w-full max-w-md"
    />
  );
}
```

#### Password Input with Visibility Toggle

```jsx
import { useState } from "react";
import { InputIcon } from "../..";

function PasswordInputExample() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <InputIcon
      right={showPassword ? "eye-off" : "eye"} // Toggle between eye and eye-off icons
      onPressRightIcon={togglePasswordVisibility}
      type={showPassword ? "text" : "password"}
      placeholder="Enter password"
      value={password}
      onChangeText={handleChange}
      className="w-full max-w-md"
    />
  );
}
```

#### Email Input with Validation

```jsx
import { useState } from "react";
import { InputIcon } from "../..";

function EmailInputExample() {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(true);

  const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    setIsValid(newEmail === "" || validateEmail(newEmail));
  };

  return (
    <InputIcon
      left="mail"
      right={isValid ? "check" : "alert-circle"}
      type="email"
      placeholder="Enter email address"
      value={email}
      onChangeText={handleChange}
      className={`w-full max-w-md ${!isValid ? "border-red-500" : ""}`}
    />
  );
}
```

### CSS Customization

The component uses the following CSS classes which can be customized in the `styles.css` file:

- `.inputIcon`: Styles for the container element
- `.inputIconLeft`: Styles for the left icon button
- `.inputIconText`: Styles for the input when a left icon is present
- `.inputIconRight`: Styles for the right icon button

### Accessibility

- Ensure icon buttons have appropriate `aria-label` attributes
- Consider adding tooltips for icon buttons to explain their function
- Test keyboard navigation and screen reader compatibility

---

## Date Input Component

### Overview

El componente InputDate proporciona un input de fecha personalizable y reutilizable basado en el componente base `Input`. Soporta tanto el modo controlado como no controlado y incluye validaciones nativas del navegador.

### Features

- ✅ **Controlled/Uncontrolled**: Funciona como componente controlado o no controlado
- ✅ **Validación de fechas**: Soporte para fechas mínimas y máximas
- ✅ **Iconos personalizables**: Iconos a la izquierda y derecha
- ✅ **Estilos personalizables**: Clase CSS personalizable
- ✅ **Formato estándar**: Input de tipo date nativo del navegador
- ✅ **TypeScript**: Completamente tipado

### Props

| Prop          | Tipo                                         | Default            | Descripción                                                                                      |
| ------------- | -------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `value`       | `string`                                     | `undefined`        | Valor del input (formato: YYYY-MM-DD). Si se proporciona, el componente funciona como controlado |
| `onChange`    | `(e: ChangeEvent<HTMLInputElement>) => void` | `undefined`        | Función que se ejecuta cuando cambia el valor                                                    |
| `placeholder` | `string`                                     | `"Select date..."` | Texto placeholder                                                                                |
| `min`         | `string`                                     | `undefined`        | Fecha mínima permitida (formato: YYYY-MM-DD)                                                     |
| `max`         | `string`                                     | `undefined`        | Fecha máxima permitida (formato: YYYY-MM-DD)                                                     |
| `format`      | `string`                                     | `"yyyy-MM-dd"`     | Formato de fecha (decorativo, el input usa formato estándar)                                     |
| `left`        | `ReactNode`                                  | `undefined`        | Icono o contenido a la izquierda                                                                 |
| `right`       | `ReactNode`                                  | `undefined`        | Icono o contenido a la derecha                                                                   |
| `className`   | `string`                                     | `""`               | Clases CSS adicionales                                                                           |

### Usage

#### Componente No Controlado (básico)

```tsx
import { InputDate } from "../..";

function MyComponent() {
  return (
    <InputDate placeholder="Selecciona fecha de nacimiento" left="calendar" />
  );
}
```

#### Componente Controlado

```tsx
import { useState } from "react";
import { InputDate } from "../..";

function BookingForm() {
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  return (
    <div className="flex gap-4">
      <InputDate
        value={departureDate}
        onChange={(e) => setDepartureDate(e.target.value)}
        placeholder="Fecha de salida"
        left="plane-departure"
        min={new Date().toISOString().split("T")[0]} // Hoy como mínimo
      />

      <InputDate
        value={returnDate}
        onChange={(e) => setReturnDate(e.target.value)}
        placeholder="Fecha de regreso"
        left="plane-arrival"
        min={departureDate || new Date().toISOString().split("T")[0]} // Después de la salida
      />
    </div>
  );
}
```

#### Con restricciones de fecha

```tsx
import { InputDate } from "../..";

function EventForm() {
  // Solo fechas futuras (desde mañana)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Máximo 6 meses adelante
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 6);

  return (
    <InputDate
      placeholder="Fecha del evento"
      left="calendar"
      min={tomorrow.toISOString().split("T")[0]}
      max={maxDate.toISOString().split("T")[0]}
      className="border-2 border-blue-500 rounded-lg"
    />
  );
}
```

#### Ejemplo completo en formulario

```tsx
import { useState } from "react";
import { InputDate, Button } from "../..";

function TravelBooking() {
  const [formData, setFormData] = useState({
    departure: "",
    return: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Booking data:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <InputDate
          value={formData.departure}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              departure: e.target.value,
            }))
          }
          placeholder="Fecha de salida"
          left="plane-departure"
          min={today}
        />

        <InputDate
          value={formData.return}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              return: e.target.value,
            }))
          }
          placeholder="Fecha de regreso"
          left="plane-arrival"
          min={formData.departure || today}
        />
      </div>

      <Button type="submit" className="w-full">
        Buscar vuelos
      </Button>
    </form>
  );
}
```

### Notas técnicas

- El componente utiliza el input nativo `type="date"` del navegador
- Las fechas deben estar en formato ISO (YYYY-MM-DD)
- El componente maneja automáticamente el estado interno cuando no se proporciona `value`
- Los iconos `left` y `right` se pasan directamente al componente `Input` base
- Las validaciones de `min` y `max` son nativas del navegador

### Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (versiones modernas)
- ✅ Dispositivos móviles (iOS/Android)
- ✅ Teclado y accesibilidad

---

## Best Practices

### Form Handling

- Always use controlled components in forms when possible
- Handle form validation and error states appropriately
- Group related form controls with semantic HTML elements

### Performance

- Avoid unnecessary re-renders by optimizing state changes
- Consider using memoization for complex input components

### Responsive Design

- Test input components across different screen sizes
- Ensure touch targets are large enough for mobile devices

## [Return list of components](../../README.md#14-component-list)
