import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function formatToE164(phone: string): string | null {
  if (!phone) return null;

  const phoneNumber = parsePhoneNumberFromString(phone);
  return phoneNumber?.isValid() ? phoneNumber.format('E.164') : null;
}

/**
 * Separates a phone number into country code and phone number
 * @param phone Full phone number in E.164 format (e.g. +11234567890)
 * @returns Object with countryCode and phone properties
 */
export function separatePhoneNumber(
  phone: string,
): { countryCode: string; phone: string } | null {
  if (!phone) return null;

  const phoneNumber = parsePhoneNumberFromString(phone);
  if (!phoneNumber?.isValid()) return null;

  return {
    countryCode: `+${phoneNumber.countryCallingCode}`,
    phone: phoneNumber.nationalNumber.toString(),
  };
}