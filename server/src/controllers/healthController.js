import mongoose from 'mongoose';

export function getHealth(req, res) {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
}
