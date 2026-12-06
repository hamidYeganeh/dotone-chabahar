import type { FC } from "react";
import type { Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { DEFAULT_LOCALE } from "@i18n/i18n.constants";
import { cn } from "@lib/utils";
import Providers from "./providers";

export const viewport: Viewport = { viewportFit: "cover" };

const iranSansX = localFont({
  src: "./fonts/IRANSansXV.woff2",
  variable: "--font-iransansx",
  weight: "100 1000",
  display: "swap",
  adjustFontFallback: false,
});

const RootLayout: FC<LayoutProps<"/">> = (props) => {
  const { children } = props;
  return (
    <html
      lang={DEFAULT_LOCALE}
      dir="rtl"
      suppressHydrationWarning
      className={cn(iranSansX.variable, "h-full font-sans antialiased")}
    >
      <body className="mx-auto flex min-h-full max-w-xl flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
