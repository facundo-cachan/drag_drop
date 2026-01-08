/**
 * @file Default Form Component
 * @description A default form component that utilizes Next.js form handling and custom input components.
 *
 * @module Form
 * @param {FormProps} props - The props for the form component.
 * @param {string} [props.className] - Additional class names for the form container.
 * @param {object} [props.image] - Image props to display at the top of the form.
 * @param {object} props.inputs - Configuration for the form inputs, including className and data array.
 * @param {string} [props.title] - The title of the form for accessibility.
 * @param {string} [props.description] - The description of the form for accessibility.
 * @param {React.ReactNode} [props.children] - Additional children elements to render below the form.
 * @param {object} props.submit - Configuration for the submit button, including icon and action.
 *
 * @returns {React.ReactElement} The rendered form component.
 *
 * @example
 * ```tsx
 * <Form
 *   className="my-form"
 *   image={{ src: "/logo.png", alt: "Form Logo" }}
 *   inputs={{
 *     className: "input-group",
 *     data: [
 *       { id: "email", type: "text", placeholder: "Email" },
 *       { id: "password", type: "password", placeholder: "Password" }
 *     ]
 *   }}
 *   title="Login Form"
 *   description="Please enter your login details"
 *   submit={{ label: "Submit", iconLeft: { name: "right-to-bracket" } }}
 * >
 *   <p>Additional information or links can go here.</p>
 * </Form>
 * ```
 *
 * @see {@link https://nextjs.org/docs/app/building-forms|Next.js Forms Documentation}
 */
// @ts-nocheck

"use client";

import NextJSForm from "next/form";

import {
  ButtonIcon,
  Image,
  Input,
  View,
} from "@/components";

import type { FormProps } from "./types";

const Form = ({
  className = "w-full",
  image,
  inputs,
  title,
  description,
  children,
  submit,
  ...props
}: FormProps) => (
  <>
    <NextJSForm
      {...props}
      aria-label={title}
      aria-describedby={description}
      className={className}
    >
      {image && <Image {...image} />}
      <View className={inputs.className ?? ""}>
        {/* inputs.data.map((input) =>
          input.type === "select" ? (
            <InputSelectIcon key={input.name} {...input} />
          ) : (
            <InputIcon key={input.name} {...input} />
          ),
        ) */}
        {inputs.data.map((input) => (<Input key={input.name} {...input} />))}
      </View>
      <ButtonIcon
        type="submit"
        iconLeft={{ name: "right-to-bracket" }}
        {...submit}
        className="input"
        styleText="mx-2"
        action={() => null}
      >
        {submit?.label || "Submit"}
      </ButtonIcon>
    </NextJSForm>
    {children}
  </>
);

export default Form;
