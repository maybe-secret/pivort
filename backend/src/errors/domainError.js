// Application error structure

export class DomainError extends Error {
  /**
   * @param {string} message     human-readable, safe to show to the client
   * @param {string} code        stable machine-readable code for the frontend
   * @param {unknown} [details]  e.g. per-field validation errors
   */
  constructor(message, code, details) {
    super(message);

    this.name = this.constructor.name;
    this.code = code;
    this.details = details;

    Error.captureStackTrace?.(this, this.constructor);
  }
}
