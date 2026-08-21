/**
 * Lightweight, dependency-free validation helpers shared by every
 * authentication form (Login, Sign Up, Forgot Password, Reset Password).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email = "") {
  return EMAIL_RE.test(email.trim());
}

export function isRequired(value = "") {
  return value.trim().length > 0;
}

/**
 * Scores a password from 0-4 and reports which individual checks pass.
 * Used to drive the strength meter + submit-eligibility on Sign Up /
 * Reset Password.
 */
export function passwordStrength(password = "") {
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let label = "Too short";
  if (password.length === 0) label = "";
  else if (score <= 2) label = "Weak";
  else if (score === 3) label = "Fair";
  else if (score === 4) label = "Good";
  else if (score >= 5) label = "Strong";

  return { score, label, checks };
}

export function isPasswordStrongEnough(password = "") {
  const { checks } = passwordStrength(password);
  // Require a sensible minimum: 8+ chars plus at least two other checks.
  const extras = [checks.upper, checks.lower, checks.number, checks.special].filter(
    Boolean
  ).length;
  return checks.length && extras >= 2;
}

export function passwordsMatch(password = "", confirm = "") {
  return password.length > 0 && password === confirm;
}
