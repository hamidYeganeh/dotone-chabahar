import { House, Wallet, Headset, UserRound } from "lucide-react";
import type { NavigationDestination } from "./BottomNavigation.types";
export const destinations = [
  { href: "/", label: "home", Icon: House },
  { href: "/wallet", label: "wallet", Icon: Wallet },
  { href: "/support", label: "support", Icon: Headset },
  { href: "/auth/profile", label: "profile", Icon: UserRound },
] as const satisfies NavigationDestination[];
