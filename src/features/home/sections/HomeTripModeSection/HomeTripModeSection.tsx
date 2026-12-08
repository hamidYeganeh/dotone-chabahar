import Link from "next/link";

export function HomeTripModesSection() {
  return (
    <h1 className="text-xl font-bold">
      <Link href="/trip?new=1" prefetch>
        درخواست سفر توریستی
      </Link>
    </h1>
  );
}
