export function errorHandler(err, req, res, _next) {
  const status = err.status || 500;
  const message = err.message || 'Erreur interne';

  if (status === 500) {
    console.error('Server Error:', err);
  }

  res.status(status).json({
    status: 'error',
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}
