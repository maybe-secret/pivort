import { DomainError } from "./domainError.js";
import { ERROR_CODES as C } from "./errorCodes.js";

export class ValidationError extends DomainError {
  constructor(message = "Validation failed", details, code = C.VALIDATION_ERROR) {
    super(message, code, details);
  }
}

export class UnauthorizedError extends DomainError {
  constructor(message = "Unauthorized", code = C.UNAUTHORIZED) {
    super(message, code);
  }
}

export class ForbiddenError extends DomainError {
  constructor(message = "You are not allowed to do this", code = C.FORBIDDEN) {
    super(message, code);
  }
}

export class NotFoundError extends DomainError {
  constructor(message = "Resource not found", code = C.NOT_FOUND) {
    super(message, code);
  }
}

export class ConflictError extends DomainError {
  constructor(message = "Resource already exists", code = C.CONFLICT) {
    super(message, code);
  }
}

export class TooManyRequestsError extends DomainError {
  constructor(message = "Too many requests, please try again later", code = C.TOO_MANY_REQUESTS) {
    super(message, code);
  }
}

export { DomainError, C as ERROR_CODES };
