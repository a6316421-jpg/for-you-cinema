
export default async function handler(req, res) {
  try {
    const key = process.env.TMDB_API_KEY;

    if (!key) {
      return res.status(500).json({ error: "API key missing" });
    }

    const { genre, page = 1, id } = req.query;

    let endpoint;

    if (id) {
      endpoint = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}&language=ar-SA`;
    } else if (genre) {
      endpoint = `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=ar-SA&with_genres=${genre}&page=${page}`;
    } else {
      endpoint = `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=ar-SA&page=${page}`;
    }

    const response = await fetch(endpoint);
    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
}
