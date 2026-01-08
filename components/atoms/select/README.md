# Componente: Select

El componente `Select` es un elemento de formulario atómico que renderiza un menú desplegable (`<select>`). Está diseñado para ser flexible, soportando tanto una lista plana de opciones como opciones agrupadas bajo etiquetas (`<optgroup>`).

## Características

- **Opciones Simples y Agrupadas**: Puede renderizar una lista simple de opciones o agruparlas semánticamente.
- **Placeholder**: Permite mostrar un texto inicial deshabilitado.
- **Accesibilidad**: Utiliza un `id` para asociar el `select` con etiquetas y otros elementos del formulario.
- **Estilo Atómico**: Construido como un componente base, pensado para ser extendido o utilizado dentro de moléculas más complejas.

## Props (`SelectProps`)

| Prop        | Tipo                                                              | Requerido | Descripción                                                                                                                            |
| :---------- | :---------------------------------------------------------------- | :-------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| `id`        | `string`                                                          | Sí        | Un identificador único para el elemento `<select>`, crucial para la accesibilidad y el manejo de formularios.                        |
| `options`     | `Array<OptionProps \| {label: string, options: OptionProps[]}>` | Sí        | Un array de objetos que define las opciones. Puede ser una lista plana de `OptionProps` o un array de grupos con sus propias opciones. |
| `placeholder` | `string`                                                          | No        | Un texto que se muestra como la primera opción, generalmente deshabilitada, para guiar al usuario.                                   |
| `disabled`  | `boolean`                                                         | No        | Si es `true`, el `select` estará deshabilitado y no se podrá interactuar con él.                                                      |
| `className` | `string`                                                          | No        | Clases de CSS adicionales para aplicar al componente.                                                                                |

### Tipo `OptionProps`

| Prop    | Tipo           | Requerido | Descripción                               |
| :------ | :------------- | :-------- | :---------------------------------------- |
| `label` | `string`       | Sí        | El texto visible para el usuario.         |
| `value` | `string`       | Sí        | El valor que se enviará con el formulario. |
| `icon`  | `IconProps["name"]` | No        | (Opcional) Un icono para mostrar junto a la opción. |

## Ejemplos de Uso

### 1. Select con Opciones Simples

Este es el caso de uso más común, donde se proporciona una lista plana de opciones.

```tsx
import { Select } from "@/components";

const flatOptions = [
  { label: "Opción 1", value: "1" },
  { label: "Opción 2", value: "2" },
  { label: "Opción 3", value: "3" },
];

function MyComponent() {
  return (
    <Select
      id="my-simple-select"
      placeholder="Selecciona una opción..."
      options={flatOptions}
    />
  );
}
```

### 2. Select con Opciones Agrupadas

Útil para organizar una lista larga de opciones en categorías.

```tsx
import { Select } from "@/components";

const groupedOptions = [
  {
    label: "Grupo 1",
    options: [
      { label: "Opción 1.1", value: "1.1" },
      { label: "Opción 1.2", value: "1.2" },
    ],
  },
  {
    label: "Grupo 2",
    options: [
      { label: "Opción 2.1", value: "2.1" },
      { label: "Opción 2.2", value: "2.2" },
    ],
  },
];

function MyComponent() {
  return (
    <Select
      id="my-grouped-select"
      placeholder="Selecciona una opción de un grupo..."
      options={groupedOptions}
    />
  );
}
```

## Consideraciones

- El componente `Select` renderiza un elemento `<select>` nativo del navegador. Para una personalización de estilo más avanzada (como cambiar la apariencia del desplegable), se necesitarían componentes más complejos o librerías de terceros.
- Este componente está diseñado para ser la base de otros más complejos, como un `InputSelectIcon`, que le añade iconos y funcionalidades adicionales.
