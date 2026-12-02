export class ApiError extends Error {
  statusCode: number;
  errors?: Record<string, string>;

  constructor(statusCode: number, message: string, errors?: Record<string, string>) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.name = "ApiError";
  }

  static badRequest(message: string, errors?: Record<string, string>) {
    return new ApiError(400, message, errors);
  }

  static unauthorized(message = "Não autorizado") {
    return new ApiError(401, message);
  }

  static notFound(message = "Recurso não encontrado") {
    return new ApiError(404, message);
  }

  static conflict(message: string, errors?: Record<string, string>) {
    return new ApiError(409, message, errors);
  }
}
