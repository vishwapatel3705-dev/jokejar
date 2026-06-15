export function toApiJoke(joke) {
  return {
    id: joke._id,
    setup: joke.setup,
    punchline: joke.punchline,
    category: joke.category,
    likes: joke.likes,
    createdAt: joke.createdAt
  };
}
