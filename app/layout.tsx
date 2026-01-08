import { Inter } from "next/font/google";

import {
  I18nProvider,
  LayoutProvider,
  NavigatorProvider,
  NotificationsProvider,
  ThemeProvider,
} from "@/providers";
import { defaultLocale, defaultMetadata, keywords } from "@/app/config/info";
import esTranslation from "@/public/i18n/es.json";

import "@/app/globals.css";
import "@/public/fonts/fontawesome-free-6.7.2-web/css/all.min.css";
import "@/public/fonts/boxicons-3.0/css/boxicons.min.css";
import "@/public/fonts/boxicons-3.0/css/transformations.min.css";

import type { JSX } from "react";
import type { Metadata } from "next";
import type { Dictionary } from "@/providers";

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: defaultMetadata.title,
  description: defaultMetadata.description,
  keywords,
};
const dictionaries = ["es"].reduce(
  (acc, locale) => {
    acc[locale] = {
      translation: esTranslation,
    };
    return acc;
  },
  {} as { [key: string]: { translation: Dictionary } },
);
export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html
      lang={defaultLocale}
      className="!scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* We pass nonce to body/html if needed, but Next.js usually handles scripts if middleware is correct. 
          Actually, for custom scripts we need nonce. 
      */}
      <body className={`${inter.className} text-n500 dark:text-n30`}>
        <NotificationsProvider>
          <NavigatorProvider>
            <ThemeProvider>
              <I18nProvider dictionaries={dictionaries}>
                <LayoutProvider>{children}</LayoutProvider>
              </I18nProvider>
            </ThemeProvider>
          </NavigatorProvider>
        </NotificationsProvider>
      </body>
    </html>
  );
}
