# Modal Component

## Overview

The Modal component creates accessible dialog boxes that can be used for alerts, confirmations, or focused user interactions. Built using the HTML `<dialog>` element, it provides a standardized, accessible way to present content that requires user attention or interaction.

## Features

- Built on the native HTML `<dialog>` element for better accessibility
- Portal-based rendering to avoid DOM hierarchy issues
- Customizable title and content
- Controlled visibility state
- Close button with customizable handler
- Backdrop with click-to-close functionality
- Keyboard navigation support (Escape key to close)
- Proper focus management

## Installation

This component is part of the internal component library and requires no additional installation.

## Usage

### Basic Usage

```jsx
import { useState } from "react";
import Modal from "@/components/molecules/modal";
import { Button } from "@/components/atoms/button";

const BasicModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <Button onClick={openModal}>Open Modal</Button>

      <Modal isOpen={isOpen} setClose={closeModal} title="Example Modal">
        <div className="p-4">
          <p>This is the content of the modal.</p>
          <div className="mt-4 flex justify-end">
            <Button onClick={closeModal}>Close</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
```

### Confirmation Dialog

```jsx
import { useState } from "react";
import Modal from "@/components/molecules/modal";
import { Button } from "@/components/atoms/button";

const ConfirmationModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState("");

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleConfirm = () => {
    setResult("Action confirmed!");
    closeModal();
  };

  const handleCancel = () => {
    setResult("Action cancelled.");
    closeModal();
  };

  return (
    <div>
      <Button onClick={openModal}>Delete Item</Button>

      {result && <p className="mt-2">{result}</p>}

      <Modal isOpen={isOpen} setClose={closeModal} title="Confirm Deletion">
        <div className="p-4">
          <p>
            Are you sure you want to delete this item? This action cannot be
            undone.
          </p>

          <div className="mt-6 flex justify-end space-x-2">
            <Button
              onClick={handleCancel}
              className="bg-gray-200 text-gray-800 hover:bg-gray-300"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
```

## Props

| Prop       | Type              | Description                              | Required | Default |
| ---------- | ----------------- | ---------------------------------------- | -------- | ------- |
| `children` | `React.ReactNode` | Content to be rendered inside the modal  | Yes      | -       |
| `title`    | `string`          | The title displayed in the modal header  | No       | 'Modal' |
| `isOpen`   | `boolean`         | Controls whether the modal is visible    | Yes      | -       |
| `setClose` | `() => void`      | Function called when the modal is closed | Yes      | -       |

## How It Works

The Modal component uses React's Portal API to render the dialog outside of the normal DOM hierarchy, ensuring it appears above all other content. It leverages the native HTML `<dialog>` element which provides built-in accessibility features.

Key implementation details:

- Uses `createPortal` to render the modal at the root level of the DOM
- Conditionally renders based on the `isOpen` prop
- Includes a ref to the dialog element for programmatic interaction
- Handles closing via the X button in the header
- Properly manages focus when the modal opens and closes

## Best Practices

### Accessibility

- Always provide a descriptive title for the modal
- Include proper focus management within the modal
- Ensure all interactive elements inside the modal are keyboard accessible
- Use appropriate ARIA attributes for screen readers
- Consider adding role="alertdialog" for critical confirmations

### UX Considerations

- Avoid nested modals when possible
- Keep modal content concise and focused
- Include clear calls-to-action
- Provide visual contrast between the modal and the background
- Ensure the modal is responsive on all screen sizes

### State Management

- Control the modal visibility from the parent component
- Handle cleanup when modal closes (e.g., form resets)
- Consider animations for smoother opening/closing transitions

## Browser Compatibility

This component works in all modern browsers that support the HTML `<dialog>` element. For older browsers, consider adding a polyfill.

## Limitations

- Requires JavaScript to function
- May have styling inconsistencies in older browsers
- May interact unexpectedly with other fixed-position elements

## Examples

### Form Modal

```jsx
import { useState } from "react";
import Modal from "@/components/molecules/modal";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";

const FormModalExample = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setIsOpen(true);
    setSubmitted(false);
  };

  const closeModal = () => setIsOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Close after showing confirmation
    setTimeout(closeModal, 1500);
  };

  return (
    <div>
      <Button onClick={openModal}>Open Form</Button>

      <Modal isOpen={isOpen} setClose={closeModal} title="Contact Form">
        <div className="p-4">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-2">Name</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChangeText={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChangeText={handleChange}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-200 text-gray-800"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-500 text-white">
                  Submit
                </Button>
              </div>
            </form>
          ) : (
            <div className="text-center py-4">
              <p className="text-green-600 text-lg">
                Form submitted successfully!
              </p>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
```

### Image Preview Modal

```jsx
import { useState } from "react";
import Modal from "@/components/molecules/modal";
import { Image } from "@/components/atoms/image";

const ImageModalExample = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openImageModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const images = [
    "/images/example1.jpg",
    "/images/example2.jpg",
    "/images/example3.jpg",
  ];

  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        {images.map((src, index) => (
          <div
            key={index}
            className="cursor-pointer"
            onClick={() => openImageModal(src)}
          >
            <Image
              src={src}
              alt={`Preview ${index + 1}`}
              width={150}
              height={150}
              className="rounded object-cover"
            />
          </div>
        ))}
      </div>

      <Modal
        isOpen={!!selectedImage}
        setClose={closeImageModal}
        title="Image Preview"
      >
        <div className="p-4 flex justify-center">
          {selectedImage && (
            <Image
              src={selectedImage}
              alt="Full size preview"
              width={600}
              height={400}
              className="max-w-full h-auto"
            />
          )}
        </div>
      </Modal>
    </div>
  );
};
```

## [Return list of components](../../README.md#14-component-list)
