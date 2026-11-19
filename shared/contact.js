export const limits = { name: 100, email: 254, message: 2000 };
export const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u;

export function validateContact(value) {
  const fields = {};
  const errors = {};
  for (const [key, limit] of Object.entries(limits)) {
    const input = typeof value?.[key] === 'string' ? value[key].trim() : '';
    fields[key] = input;
    if (!input) {
      errors[key] = { name: 'Enter your name.', email: 'Enter your email address.', message: 'Enter a message.' }[key];
    } else if (input.length > limit) {
      errors[key] = `Use ${limit} characters or fewer.`;
    } else if (key === 'email' && !emailPattern.test(input)) {
      errors.email = 'Enter a valid email address.';
    }
  }
  return { fields, errors };
}
