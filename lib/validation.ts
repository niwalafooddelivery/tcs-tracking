export interface ValidationResult {
  isValid: boolean;
  sanitizedCn: string;
  errorMessage?: string;
}

/**
 * Validates and sanitizes a TCS Consignment Note (CN) number.
 * Valid CN numbers are typically 8 to 15 digits or alphanumeric characters.
 */
export function validateAndSanitizeCn(input: unknown): ValidationResult {
  if (typeof input !== "string") {
    return {
      isValid: false,
      sanitizedCn: "",
      errorMessage: "Consignment number must be provided as a text string.",
    };
  }

  // Trim whitespace and remove common delimiters like hyphens or internal spaces
  const sanitized = input.trim().replace(/[\s\-_]/g, "");

  if (!sanitized) {
    return {
      isValid: false,
      sanitizedCn: "",
      errorMessage: "Please enter a valid TCS CN number to track your parcel.",
    };
  }

  // Alphanumeric security check (prevent any SQL injection, script injection or invalid characters)
  const alphanumericRegex = /^[a-zA-Z0-9]+$/;
  if (!alphanumericRegex.test(sanitized)) {
    return {
      isValid: false,
      sanitizedCn: sanitized,
      errorMessage: "CN number contains invalid characters. Only letters and numbers are permitted.",
    };
  }

  // Length check: TCS CN numbers are typically 8-15 characters
  if (sanitized.length < 6 || sanitized.length > 20) {
    return {
      isValid: false,
      sanitizedCn: sanitized,
      errorMessage: "Consignment number should typically be between 8 and 15 digits (minimum 6, maximum 20).",
    };
  }

  return {
    isValid: true,
    sanitizedCn: sanitized.toUpperCase(),
  };
}

/**
 * Validates contact form submission data.
 */
export function validateContactForm(data: {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  cnNumber?: string;
}) {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please provide your name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = "Subject is required (at least 3 characters).";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters long.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
