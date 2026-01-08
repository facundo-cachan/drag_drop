type Locale = "en" | "es" | "fr" | "de" | "it" | "pt" | "zh" | "ja" | "ru";

export type I18NContextType = {
  dic: {
    language: string;
    misc: {
      [key: string]: string;
    };
    screens: {
      [key: string]: {
        [key: string]: string;
      };
    };
  };
  lang: Locale;
  changeLanguage: (lang: Locale) => void;
};
export type I18NProviderProps = {
  children: React.ReactNode;
  storageKey?: string;
};
