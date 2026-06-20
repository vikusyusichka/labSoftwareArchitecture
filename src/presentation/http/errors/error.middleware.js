const STATUS_BY_ERROR_CODE = {
    VALIDATION_ERROR: 400,
    UNAUTHORIZED_ERROR: 401,
    NOT_FOUND_ERROR: 404,
    CONFLICT_ERROR: 409,
  };
  
  function errorMiddleware(error, req, res, next) {
    const status = STATUS_BY_ERROR_CODE[error.code] || 500;
  
    if (status === 500) {
      console.error(error);
    }
  
    return res.status(status).json({
      message: status === 500 ? 'Internal server error' : error.message,
      errors: error.details || undefined,
    });
  }
  
  module.exports = errorMiddleware;
