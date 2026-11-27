export function getTopRated(shows, count = 10) {
  const topShows = [...shows]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
  return topShows;
}
export function getTopByGenre(shows, genre, count = 10) {
  const matching = shows.filter((show) => {
    return show.genres.includes(genre);
  });

  return getTopRated(matching, count);
}
