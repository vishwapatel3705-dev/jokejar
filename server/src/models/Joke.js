import mongoose from 'mongoose';

const jokeSchema = new mongoose.Schema(
  {
    setup: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160
    },
    punchline: {
      type: String,
      required: true,
      trim: true,
      maxlength: 220
    },
    category: {
      type: String,
      default: 'general',
      trim: true,
      maxlength: 40
    },
    likes: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  { timestamps: true }
);

const Joke = mongoose.model('Joke', jokeSchema);

export default Joke;
