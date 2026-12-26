export default async function handler(req, res) {
  try {
    const key = process.env.TMDB_API_KEY;

    if (!key) {
      return res.status(500).json({ error: "API key missing" });
    }

    const { genre, page = 1 } = req.query;

    let url = `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=ar-SA&page=${page}`;

    if (genre) {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=ar-SA&with_genres=${genre}&page=${page}&sort_by=popularity.desc`;
    }

    const response = await fetch(url);
    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
}
