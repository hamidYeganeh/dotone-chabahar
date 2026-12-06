const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

export function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, function (digit) {
      return String(digit.charCodeAt(0) - 0x06f0);
    })
    .replace(/[٠-٩]/g, function (digit) {
      return String(digit.charCodeAt(0) - 0x0660);
    })
    .replace(/\D/g, "");
}

export function localizeDigits(value: string, locale: string) {
  return locale === "fa"
    ? value.replace(/\d/g, function (digit) {
        return persianDigits[Number(digit)];
      })
    : value;
}

export function formatPhone(value: string) {
  return [value.slice(0, 4), value.slice(4, 7), value.slice(7, 11)]
    .filter(Boolean)
    .join(" ");
}

export function formatPhoneEdit(
  value: string,
  previous: string,
  cursor: number,
  inputType: string,
) {
  let digits = normalizeDigits(value);
  let digitsBeforeCursor = normalizeDigits(value.slice(0, cursor)).length;

  // Deleting a separator should remove the adjacent digit.
  if (
    digits === previous &&
    value.length === formatPhone(previous).length - 1
  ) {
    if (inputType === "deleteContentBackward") {
      digitsBeforeCursor = Math.max(0, digitsBeforeCursor - 1);
      digits =
        digits.slice(0, digitsBeforeCursor) +
        digits.slice(digitsBeforeCursor + 1);
    } else if (inputType === "deleteContentForward") {
      digits =
        digits.slice(0, digitsBeforeCursor) +
        digits.slice(digitsBeforeCursor + 1);
    }
  }

  const next = digits.slice(0, 11);
  return {
    digits: next,
    cursor: formatPhone(next.slice(0, digitsBeforeCursor)).length,
  };
}
