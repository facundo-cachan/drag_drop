# Tabs Component

## Overview

The `Tabs` component is a flexible, responsive tab-based navigation system designed for Next.js applications. It leverages the project's atomic design system (using `View` and `Button` components) and features built-in state management for the active tab, support for disabled states, and extensive customization options via Tailwind CSS classes.

## Props

### `TabItem` Interface

| Property   | Type                   | Description                                  | Required |
| ---------- | ---------------------- | -------------------------------------------- | -------- |
| `id`       | `string`               | Unique identifier for the tab                | Yes      |
| `label`    | `string \| ReactNode`  | Label to display in the tab header           | Yes      |
| `content`  | `ReactNode`            | Content to display when the tab is active    | Yes      |
| `disabled` | `boolean`              | Whether the tab is disabled                  | No       |

### `TabsProps` Interface

| Property             | Type                     | Description                                            | Default                                    |
| -------------------- | ------------------------ | ------------------------------------------------------ | ------------------------------------------ |
| `items`              | `TabItem[]`              | Array of tab items                                     | -                                          |
| `defaultActiveTab`   | `string`                 | ID of the tab to be active by default                  | `items[0].id`                              |
| `onTabChange`        | `(id: string) => void`   | Callback function when a tab is changed                | -                                          |
| `className`          | `string`                 | Additional CSS classes for the container               | `""`                                       |
| `activeTabClassName` | `string`                 | Additional CSS classes for the active tab header       | `"border-primary text-primary"`            |
| `tabClassName`       | `string`                 | Additional CSS classes for the tab header              | `"border-transparent text-gray-500 ..."`   |
| `tabListClassName`   | `string`                 | Additional CSS classes for the tab list container      | `"border-b border-gray-200"`               |
| `contentClassName`   | `string`                 | Additional CSS classes for the active tab content      | `"py-4"`                                   |

## Basic Usage

```tsx
import { Tabs } from "@/components";

const MyTabs = () => {
  const tabItems = [
    {
      id: "description",
      label: "Description",
      content: <div>Details about the item...</div>,
    },
    {
      id: "specs",
      label: "Specifications",
      content: <div>Technical specs...</div>,
    },
    {
      id: "reviews",
      label: "Reviews",
      content: <div>Customer reviews...</div>,
    },
  ];

  return <Tabs items={tabItems} />;
};
```

## Advanced Examples

### Controlled-like Behavior (Callback)

```tsx
import { Tabs } from "@/components";

const MyTabs = () => {
  const handleTabChange = (id: string) => {
    console.log(`Switched to tab: ${id}`);
  };

  return (
    <Tabs 
      items={myItems} 
      onTabChange={handleTabChange} 
      defaultActiveTab="specs"
    />
  );
};
```

### Disabled Tabs

```tsx
const tabItems = [
  { id: "active", label: "Active Tab", content: <div>Working content</div> },
  { id: "disabled", label: "Coming Soon", content: null, disabled: true },
];

return <Tabs items={tabItems} />;
```

### Custom Styling

```tsx
<Tabs
  items={items}
  activeTabClassName="border-blue-600 text-blue-600"
  tabClassName="text-slate-400 hover:text-slate-600"
  tabListClassName="border-b-2 border-slate-100"
  contentClassName="mt-6 px-4 bg-slate-50 rounded"
/>
```

## Accessibility Considerations

-   **Roles**: Uses explicit `role="tabpanel"` for the content area via the `View` component. The navigation container renders as a `nav` element (via `View type="nav"`).
-   **Aria Labels**: The navigation container is labeled as `"Tabs"` via `aria-label`.
-   **Keyboard Navigation**: Tab buttons are rendered using the `Button` component, ensuring they are focusable and triggerable via standard keyboard interactions (Enter/Space).
-   **Dynamic State**: Uses `aria-current="page"` to indicate the active tab to assistive technologies.

## Performance

-   Uses React's `useState` for internal state management.
-   The content of the active tab is dynamically rendered based on the selected ID, avoiding unnecessary DOM clutter for hidden tabs.

## [Return list of components](../../README.md#14-component-list)
