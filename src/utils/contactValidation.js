const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const INITIAL_CONTACT_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Validates a single contact field and returns an error message or empty string.
 */
export function validateContactField(fieldName, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : '';

  switch (fieldName) {
    case 'name':
      if (!value) return 'Please enter your name.';
      if (value.length < 2) return 'Name must be at least 2 characters.';
      return '';

    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(value)) return 'Please enter a valid email address.';
      return '';

    case 'subject':
      if (!value) return 'Please enter a subject.';
      if (value.length < 3) return 'Subject must be at least 3 characters.';
      return '';

    case 'message':
      if (!value) return 'Please enter a message.';
      if (value.length < 10) return 'Message must be at least 10 characters.';
      return '';

    default:
      return '';
  }
}

/**
 * Validates all contact form fields and returns { isValid, errors, sanitized }.
 */
export function validateContactForm(values) {
  const sanitized = {
    name: (values.name || '').trim(),
    email: (values.email || '').trim(),
    subject: (values.subject || '').trim(),
    message: (values.message || '').trim(),
  };

  const errors = {};
  for (const field of Object.keys(INITIAL_CONTACT_VALUES)) {
    const error = validateContactField(field, sanitized[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
