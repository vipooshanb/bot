const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Minimum digits for an optional phone field when provided. */
const PHONE_MIN_DIGITS = 7;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= PHONE_MIN_DIGITS;
}

export function validateDemoRequest(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.message.trim()) {
    errors.message = "Message is required.";
  }

  if (data.phone?.trim() && !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
}
