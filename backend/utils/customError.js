// Custom Error Class
class CustomError extends Error {
    constructor(message, status = 500, code = 'UNKNOWN_ERROR', file = 'Unknown file', line = 'Unknown line', column = 'Unknown column') {
      super(message);
      this.status = status;
      this.code = code;
      this.file = file;
      this.line = line;
      this.column = column;
  
      // Capture stack trace (if supported)
      if (Error.captureStackTrace) {
        Error.captureStackTrace(this, this.constructor);
      }
    }
  }
  
  // Function to throw custom error
  const throwError = (message, status = 500, code = 'UNKNOWN_ERROR') => {
    const error = new Error(message);
  
    // Parse the stack trace to extract file, line, column
    const stackLine = error.stack.split('\n')[2]?.trim();
    const locationMatch = stackLine?.match(/\((.*):(\d+):(\d+)\)/);
  
    const file = locationMatch?.[1] || 'Unknown file';
    const line = locationMatch?.[2] || 'Unknown line';
    const column = locationMatch?.[3] || 'Unknown column';
  
    // Throw custom error with parsed details
    throw new CustomError(message, status, code, file, line, column);
  };
  
  // Error response handler
  const handleErrorResponse = (res, err, msg = "Internal server error") => {
    // If it's a known CustomError, return the custom response
    if (err instanceof CustomError) {
      return res.status(err.status).json({
        message: err.message,
        status: err.status,
        code: err.code,
        file: err.file,
        line: err.line,
        column: err.column,
      });
    }
  
    // For unexpected errors, log them and respond with a generic message
    console.error("Unknown error:", err);
    return res.status(500).json({
      message: msg,
      error: err.message || 'Unknown error occurred',
    });
  };
  
  module.exports = {
    CustomError,
    throwError,
    handleErrorResponse,
  };
  /** example usage
  const createItem = async (req, res) => {
    try {
      // Simulating a validation failure
      const { title, price } = req.body;
      if (!title || !price) {
        throwError("Missing required fields: title and price", 400, "VALIDATION_ERROR");
      }
  
      // Imagine item creation logic here
      const newItem = { title, price }; // This would be a DB save or some other logic
  
      res.status(201).json({ message: "Item created successfully", item: newItem });
    } catch (err) {
      // If the error is an instance of CustomError, it will be caught and handled.
      // return generic error otherwise
      handleErrorResponse(res, err, "Put optional error message here, used if generic/normal error is caught");
    }
  };
  */