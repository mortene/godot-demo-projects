import { DateTime } from "luxon";

export function localBirthToUTCISOString(
  birthDate: string,
  birthTime: string,
  timezone: string,
): string {
  const local = DateTime.fromISO(`${birthDate}T${birthTime}`, { zone: timezone });

  if (!local.isValid) {
    throw new Error(
      `Invalid local birth datetime (${birthDate} ${birthTime}) for timezone ${timezone}: ${local.invalidReason ?? "unknown reason"}`,
    );
  }

  const utcIso = local.toUTC().toISO({ suppressMilliseconds: true });
  if (!utcIso) {
    throw new Error("Failed to convert local birth datetime to UTC ISO string");
  }

  return utcIso;
}
