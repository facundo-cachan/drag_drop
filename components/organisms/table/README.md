# Table Component

## Overview

The `Table` component is a flexible, modular table built using the **Compound Component** pattern. It allows for highly customizable table structures while maintaining semantic HTML and consistent styling through the use of atomic components like `View` and `Text`.

## Components

### `Table` (Root)
The main container that wraps the entire table structure.

| Prop | Type | Description | Required | Default |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Unique identifier for the table element | Yes | - |
| `children` | `ReactNode` | Content of the table (Header, Body, etc.) | Yes | - |
| `className` | `string` | CSS classes for the outer container | No | `""` |

### `Table.Header`
Wrapper for the table head (`<thead>`).

### `Table.Body`
Wrapper for the table body (`<tbody>`). Automatically applies `divide-y divide-gray-200`.

### `Table.Row`
Wrapper for a table row (`<tr>`).

### `Table.Cell`
A cell container, which can be either a data cell (`<td>`) or a header cell (`<th>`).

| Prop | Type | Description | Required | Default |
| :--- | :--- | :--- | :--- | :--- |
| `type` | `"td" \| "th"` | The type of cell to render | No | `"td"` |
| `className` | `string` | CSS classes for the cell | No | `""` |

## Basic Usage

```tsx
import { Table } from "@/components";

const UserTable = () => {
  return (
    <Table id="users-table">
      <Table.Header>
        <Table.Row>
          <Table.Cell type="th">Name</Table.Cell>
          <Table.Cell type="th">Role</Table.Cell>
          <Table.Cell type="th">Status</Table.Cell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>John Doe</Table.Cell>
          <Table.Cell>Admin</Table.Cell>
          <Table.Cell>Active</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Jane Smith</Table.Cell>
          <Table.Cell>Editor</Table.Cell>
          <Table.Cell>Inactive</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  );
};
```

## Features

- **Compound Pattern**: Offers maximum flexibility by allowing you to compose the table structure exactly as needed.
- **Smart Content Wrapping**: If a `TableCell` receives a string as `children`, it automatically wraps it in a `Text` component for consistent typography.
- **Responsive Container**: The root `Table` component is wrapped in a container with `overflow-x-auto` to ensure it doesn't break mobile layouts.
- **Semantic HTML**: Uses the `View` atom to render actual `table`, `thead`, `tbody`, `tr`, `th`, and `td` elements.

## Customization

Since each part of the table is a component, you can easily apply Tailwind classes to any level:

```tsx
<Table id="custom-table" className="shadow-xl">
  <Table.Row className="bg-blue-50">
    <Table.Cell className="font-bold text-blue-900 text-right">
      Total
    </Table.Cell>
  </Table.Row>
</Table>
```

## [Return list of components](../../README.md#14-component-list)
