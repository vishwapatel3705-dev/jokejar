export function errorHandler(error, req, res, next) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors)[0].message });
  }

  console.error(error);
  res.status(500).json({ message: 'Something went sideways.' });
}
