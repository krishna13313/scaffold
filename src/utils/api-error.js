class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.success = false;

    // Preserve stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

export { ApiError };
