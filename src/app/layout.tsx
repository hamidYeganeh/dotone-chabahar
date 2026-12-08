import type { Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PageTransition } from "@common/PageTransition";
import { DEFAULT_LOCALE } from "@i18n/i18n.constants";
import { cn } from "@lib/utils";
import Providers from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

const iranSansX = localFont({
  src: "./fonts/IRANSansXV.woff2",
  variable: "--font-iransansx",
  weight: "100 1000",
  display: "swap",
  adjustFontFallback: false,
});

function RootLayout(props: LayoutProps<"/">) {
  const { children } = props;
  const htmlClassName = cn(iranSansX.variable, "h-full font-sans antialiased");
  return (
    <html
      lang={DEFAULT_LOCALE}
      dir="rtl"
      suppressHydrationWarning
      className={htmlClassName}
    >
      <body className="mx-auto flex min-h-full w-full max-w-xl flex-col">
        <Providers>
          <PageTransition effect="slide" className="min-h-dvh bg-background">
            {children}
          </PageTransition>
        </Providers>
      </body>
    </html>
  );
}

export default RootLayout;
