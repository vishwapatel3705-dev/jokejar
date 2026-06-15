import Joke from '../models/Joke.js';
import { toApiJoke } from '../utils/toApiJoke.js';

export async function getJokes(req, res, next) {
  try {
    const search = req.query.search?.trim();
    const filter = search
      ? {
          $or: [
            { setup: { $regex: search, $options: 'i' } },
            { punchline: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } }
          ]
        }
      : {};

    const jokes = await Joke.find(filter).sort({ likes: -1, createdAt: -1 });
    res.json(jokes.map(toApiJoke));
  } catch (error) {
    next(error);
  }
}

export async function getRandomJoke(req, res, next) {
  try {
    const [joke] = await Joke.aggregate([{ $sample: { size: 1 } }]);
    if (!joke) {
      return res.status(404).json({ message: 'No jokes in the jar yet.' });
    }

    res.json(toApiJoke(joke));
  } catch (error) {
    next(error);
  }
}

export async function createJoke(req, res, next) {
  try {
    const { setup, punchline, category } = req.body;
    const joke = await Joke.create({ setup, punchline, category });
    res.status(201).json(toApiJoke(joke));
  } catch (error) {
    next(error);
  }
}

export async function likeJoke(req, res, next) {
  try {
    const joke = await Joke.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true, runValidators: true }
    );

    if (!joke) {
      return res.status(404).json({ message: 'Joke not found.' });
    }

    res.json(toApiJoke(joke));
  } catch (error) {
    next(error);
  }
}

export async function deleteJoke(req, res, next) {
  try {
    const joke = await Joke.findByIdAndDelete(req.params.id);
    if (!joke) {
      return res.status(404).json({ message: 'Joke not found.' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
