import localFont from "next/font/local";
import "./globals.css";
import { DEFAULT_LOCALE } from "@/i18n/i18n.constants";
import { cn } from "@/lib/utils";
import Providers from "./providers";

const iranSansX = localFont({
  src: "./fonts/IRANSansXV.woff2",
  variable: "--font-iransansx",
  weight: "100 1000",
  display: "swap",
  adjustFontFallback: false,
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      dir="rtl"
      className={cn(iranSansX.variable, "h-full font-sans antialiased")}
    >
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
