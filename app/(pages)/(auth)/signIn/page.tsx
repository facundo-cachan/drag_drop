"use client";

import { Form } from "@/components";
import { useNotification, useNavigator } from "@/providers";
import { signIn } from "@/pages/(auth)/actions";

import type { JSX } from "react";
import type { RequestResponse } from "@/app/types";
import type { FormProps } from "@/components/types";

const inputs: FormProps["inputs"] = {
  className: "flex flex-col gap-4",
  data: [
    {
      name: "email",
      type: "email",
      placeholder: "Email",
      value: "fcachan@seguridadvial.gob.ar",
    },
    {
      name: "password",
      type: "password",
      placeholder: "Password",
    },
  ],
};

/**
 * @name PageSignIn
 * @description The sign-in page component.
 * @returns {JSX.Element} The rendered sign-in page.
 */
export default function PageSignIn(): JSX.Element {
  const { navigate } = useNavigator();
  const { notify } = useNotification();

  /**
   * @description Handles the form submission.
   * @param {FormData} data - The form data.
   */
  const handleAction = async (data: FormData): Promise<void> => {
    signIn(data).then(({ statusCode, data, message }: RequestResponse<any>) => {
      if (statusCode === 200) {
        const appName = String(process.env.NEXT_PUBLIC_APP_NAME);
        sessionStorage.setItem(
          appName,
          JSON.stringify(data.token),
        );
        // Set cookie for middleware access
        document.cookie = `${appName}=${data.token}; path=/; max-age=86400; SameSite=Lax; Secure`;

        notify("success", "Bienvenido");
        navigate("/backoffice");
      } else {
        notify("error", message ?? "Error al iniciar sesión");
      }
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-4 text-sans">
      <main className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800 p-8">
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Sign In
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-center">
            Access your Sigesta account
          </p>
        </div>

        <Form
          id="signIn-form"
          className="space-y-6"
          inputs={inputs}
          action={handleAction}
          submit={{
            label: "Entrar",
            className:
              "w-full py-3.5 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-lg",
          }}
        />

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} ANSV - Sigesta
          </p>
        </div>
      </main>
    </div>
  );
}
