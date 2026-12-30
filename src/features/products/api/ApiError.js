export class ApiError extends Error {
  // fieldErrors: { name: 'Already used' } — shown next to the matching form input.
  constructor(message, { status = 0, fieldErrors = {} } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
