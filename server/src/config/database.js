import mongoose from 'mongoose';
import Joke from '../models/Joke.js';
import { seedJokes } from '../data/seedJokes.js';

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/joke-jar';

export async function connectDatabase() {
  await mongoose.connect(mongoUri);

  const count = await Joke.countDocuments();
  if (count === 0) {
    await Joke.insertMany(seedJokes);
  }
}
