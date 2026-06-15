import { Router } from 'express';
import {
  createJoke,
  deleteJoke,
  getJokes,
  getRandomJoke,
  likeJoke
} from '../controllers/jokeController.js';

const router = Router();

router.get('/', getJokes);
router.get('/random', getRandomJoke);
router.post('/', createJoke);
router.patch('/:id/like', likeJoke);
router.delete('/:id', deleteJoke);

export default router;
