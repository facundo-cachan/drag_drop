"use client";

import { useContext } from "react";
import i18n from "i18next";
import { I18nContext, I18nextProvider, initReactI18next } from "react-i18next";

export type Dictionary = Record<string, string>;
interface I18NProviderProps {
  children: React.ReactNode | React.ReactNode[];
  dictionaries?: { [key: string]: { translation: Dictionary } };
}

const I18NProvider = ({ children, dictionaries = {} }: I18NProviderProps) => {
  if (!i18n.isInitialized) {
    i18n
      .use(initReactI18next)
      // .use(languageDetectorPlugin)
      .init({
        resources: dictionaries,
        compatibilityJSON: "v4",
        fallbackLng: "es",
        interpolation: {
          escapeValue: false,
        },
      })
      .then(() => {
        console.log(`🔵 i18n initialized`);
      })
      .catch((err) => {
        console.log(`🔴 i18n init error`, err);
      });
  }

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export const useI18N = () => {
  const { i18n } = useContext(I18nContext);
  if (!i18n) {
    throw new Error("useI18N must be used within a I18NProvider");
  }
  return i18n;
};

export default I18NProvider;
