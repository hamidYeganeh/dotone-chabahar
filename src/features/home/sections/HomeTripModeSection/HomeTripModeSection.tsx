import Link from "next/link";

export function HomeTripModesSection() {
  return (
    <h1 className="text-xl font-bold">
      <Link href="/trip" transitionTypes={["push"]}>
        درخواست سفر توریستی
      </Link>
    </h1>
  );
}
