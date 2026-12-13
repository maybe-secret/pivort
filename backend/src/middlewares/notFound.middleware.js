import { NotFoundError, ERROR_CODES as C } from "../errors/index.js";

export const notFound = (req, res, next) => {
  next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`, C.ROUTE_NOT_FOUND));
};
