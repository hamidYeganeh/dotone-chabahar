import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import type { FC, PropsWithChildren } from "react";

const Providers: FC<PropsWithChildren> = (props) => {
  const { children } = props;
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </ThemeProvider>
  );
};

export default Providers;
