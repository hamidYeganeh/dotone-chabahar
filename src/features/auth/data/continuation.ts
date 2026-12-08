export function riderContinuation(value: unknown) {
  if (typeof value !== "string") return "/";
  const [path] = value.split("?");
  return path === "/" || path === "/trip" ? value : "/";
}

export function riderAuthHref(page: "sign-in" | "profile", continueTo: string) {
  const path = "/auth/" + page;
  return continueTo === "/"
    ? path
    : path + "?" + new URLSearchParams({ next: continueTo });
}
