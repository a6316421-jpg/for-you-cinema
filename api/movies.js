
export default async function handler(req, res) {
  try {
    const key = process.env.TMDB_API_KEY;

    if (!key) {
      return res.status(500).json({
        error: "TMDB API key is missing"
      });
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=ar-SA&page=1`
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "TMDB request failed"
      });
    }

    const data = await response.json();

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      error: "Server error"
    });
  }
}
