import { NextIntlClientProvider } from "next-intl";
import type { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
