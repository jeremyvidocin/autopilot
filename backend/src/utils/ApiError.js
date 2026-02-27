export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }

  static badRequest(msg = 'Requête invalide') {
    return new ApiError(400, msg);
  }

  static unauthorized(msg = 'Non autorisé') {
    return new ApiError(401, msg);
  }

  static forbidden(msg = 'Accès interdit') {
    return new ApiError(403, msg);
  }

  static notFound(msg = 'Non trouvé') {
    return new ApiError(404, msg);
  }

  static conflict(msg = 'Conflit') {
    return new ApiError(409, msg);
  }

  static internal(msg = 'Erreur interne') {
    return new ApiError(500, msg);
  }
}
