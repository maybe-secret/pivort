import { ValidationError, ConflictError, ERROR_CODES as C } from "../errors/index.js";

/**
 * Translates Mongoose/MongoDB errors into domain errors. Always throws.
 * @param {unknown} err
 * @param {{ conflictCode?: string }} [opts]  override the code for duplicate-key conflicts
 */
export function handleMongoError(err, { conflictCode = C.CONFLICT } = {}) {
  // Schema validation (required, minlength, enum, ...)
  if (err?.name === "ValidationError" && err.errors) {
    const details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
    throw new ValidationError("Validation failed", details);
  }

  // Bad ObjectId, e.g. findById('abc')
  if (err?.name === "CastError") {
    throw new ValidationError(`Invalid ${err.path}`, undefined, C.INVALID_ID);
  }

  // Duplicate key on a unique index
  if (err?.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0];
    throw new ConflictError(`${field ?? "Value"} already exists`, conflictCode);
  }

  throw err; // unknow: the global handler will teat it as a 500
}
