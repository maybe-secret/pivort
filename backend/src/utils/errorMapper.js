import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  TooManyRequestsError,
  UnauthorizedError,
  ValidationError,
  ERROR_CODES as C,
  DomainError,
} from "../errors/index.js";

const STATUS_BY_CLASS = [
  [ValidationError, 400],
  [UnauthorizedError, 401],
  [ForbiddenError, 403],
  [NotFoundError, 404],
  [ConflictError, 409],
  [TooManyRequestsError, 429],
];

/**
 * @returns {{status:number, code:string, message:string, details?:unknown, expected:boolean}}
 * `expected` = a known, client-safe error. Unknown errors are bugs (expected: false).
 */
export function toHttpError(err) {
  // 1. Our domain errors
  if (err instanceof DomainError) {
    const match = STATUS_BY_CLASS.find(([Cls]) => err instanceof Cls);
    if (match) {
      return {
        status: match[1],
        code: err.code,
        message: err.message,
        details: err.details,
        expected: true,
      };
    }
  }

  // 2. JWT
  if (err?.name === "TokenExpiredError") {
    return { status: 401, code: C.TOKEN_EXPIRED, message: "Token expired", expected: true };
  }
  if (err?.name === "JsonWebTokenError") {
    return { status: 401, code: C.INVALID_TOKEN, message: "Invalid token", expected: true };
  }

  // 3. Body parser errors from express.json()
  if (err?.type === "entity.parse.failed") {
    return { status: 400, code: C.INVALID_JSON, message: "Invalid JSON", expected: true };
  }
  if (err?.type === "entity.too.large") {
    return {
      status: 413,
      code: C.PAYLOAD_TOO_LARGE,
      message: "Request body too large",
      expected: true,
    };
  }

  // 4.Any other client-safe 4xx coming from Express / http-errors
  const status = err?.status ?? err?.statusCode;
  if (Number.isInteger(status) && status >= 400 && status < 500 && err.expose !== false) {
    return { status, code: "BAD_REQUEST", message: err.message, expected: true };
  }

  // 5. Unknow = bug. Never trust the message.
  return { status: 500, code: C.INTERNAL_ERROR, message: "Internal Server Error", expected: false };
}
