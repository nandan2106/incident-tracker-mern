export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

// Express 5 sends errors from async handlers here automatically
export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join('. ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID or value' });
  if (err.code === 11000) return res.status(409).json({ message: 'That email is already registered' });
  if (err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
}
