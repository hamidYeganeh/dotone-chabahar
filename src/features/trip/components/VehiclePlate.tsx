const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

function persian(value: string) {
  return value.replace(/[0-9]/g, (digit) => persianDigits[Number(digit)]);
}

export function VehiclePlate({ value }: { value: string }) {
  const normalized = value
    .replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 15))
    .trim();
  const standard =
    /^(\d{2})\s*([\p{Script=Arabic}])\s*(\d{3})(?:[\s–-]+(\d{2}))?$/u.exec(
      normalized,
    );
  const numeric = /^(\d{6})[\s–-]*(\d{2})$/.exec(normalized);
  const serial = standard
    ? standard.slice(1, 4).join(" ")
    : (numeric?.[1] ?? normalized);
  const region = standard?.[4] ?? numeric?.[2];

  return (
    <span
      dir="ltr"
      role="img"
      aria-label={`پلاک خودرو: ${value}`}
      className="inline-flex max-w-full items-stretch overflow-hidden rounded-none border border-black bg-white text-black"
    >
      <span
        aria-hidden
        className="flex w-3.5 shrink-0 flex-col items-center justify-between bg-[#12439a] px-0.5 py-0.5 text-[5px] leading-none font-bold text-white"
      >
        <span className="grid w-full grid-rows-3 overflow-hidden rounded-[1px]">
          <span className="h-px bg-green-500" />
          <span className="h-px bg-white" />
          <span className="h-px bg-red-500" />
        </span>
        IRAN
      </span>
      {[serial, region].filter(Boolean).map((part, index) => (
        <span
          key={index}
          aria-hidden
          className="flex min-w-0 flex-col text-center leading-none font-bold [&+&]:border-s [&+&]:border-neutral-800"
        >
          <span className="truncate px-1 pt-0.5 text-[17px]">
            {persian(part!)}
          </span>
          <span className="min-w-6 truncate border-t border-neutral-800 px-1 pb-px text-[11px] tracking-[0.08em]">
            {part}
          </span>
        </span>
      ))}
    </span>
  );
}
