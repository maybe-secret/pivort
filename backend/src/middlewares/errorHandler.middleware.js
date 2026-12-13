import config from "../config/env.js";
import { toHttpError } from "../utils/errorMapper.js";

// Must keep all 4 param, or Express won't treat it as an error handler
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  // Response already started: let Express close the connection
  if (res.headersSent) return next(err);

  const isProd = config.env === "production";
  const { status, code, message, details, expected } = toHttpError(err);

  if (status >= 500) {
    console.error(`[${req.method}] ${req.originalUrl}`, err);
  }

  res.status(status).json({
    error: {
      // In dev, show the real message of unexpected errors to make debugging easier
      message: !expected && !isProd ? err.message : message,
      code,
      ...(details && { details }),
      ...(!isProd && { stack: err.stack }),
    },
  });
};
