import { useMemo, useSyncExternalStore } from "react";
import {
  mockPhone,
  readMockProfile,
  subscribeToMockSession,
} from "@lib/mock-session";
import { profileSchema } from "../forms/AuthProfileForm/AuthProfileForm.schema";
import type { RiderProfile } from "../forms/AuthProfileForm/AuthProfileForm.schema";

type RiderSession =
  | { status: "loading" | "unavailable" | "signed-out" }
  | { status: "signed-in"; phone: string; profile: RiderProfile | null };

const schema = profileSchema();
const serverSnapshot = () => undefined;

function snapshot() {
  try {
    const phone = mockPhone();
    return phone ? JSON.stringify([phone, readMockProfile(phone)]) : null;
  } catch {
    return "";
  }
}

function parseProfile(stored: string | null) {
  if (!stored) return null;
  try {
    const result = schema.safeParse(JSON.parse(stored));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function useRiderSession(): RiderSession {
  const stored = useSyncExternalStore(
    subscribeToMockSession,
    snapshot,
    serverSnapshot,
  );
  return useMemo(() => {
    if (stored === undefined) return { status: "loading" };
    if (stored === "") return { status: "unavailable" };
    if (stored === null) return { status: "signed-out" };
    const [phone, profile]: [string, string | null] = JSON.parse(stored);
    return { status: "signed-in", phone, profile: parseProfile(profile) };
  }, [stored]);
}
