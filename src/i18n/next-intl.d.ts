import type { LOCALES } from "./i18n.constants";
import type { messages } from "./messages";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof LOCALES)[number];
    Messages: typeof messages;
  }
}
