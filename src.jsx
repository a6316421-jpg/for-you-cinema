
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const genres = [
  { id: "", name: "الكل" },
  { id: 28, name: "أكشن" },
  { id: 27, name: "رعب" },
  { id: 35, name: "كوميديا" },
  { id: 18, name: "دراما" },
  { id: 878, name: "خيال علمي" },
  { id: 10749, name: "رومانسي" },
  { id: 12, name: "مغامرات" },
  { id: 80, name: "جريمة" },
  { id: 14, name: "فانتازيا" }
];

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const url = genre
      ? `/api/movies?genre=${genre}`
      : "/api/movies";

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setMovies(data.results || []))
      .catch(() => setError("تعذر تحميل الأفلام"))
      .finally(() => setLoading(false));
  }, [genre]);

  const filteredMovies = movies.filter((movie) =>
    movie.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app">
      <header className="header">
        <h1>𝑭𝒐𝒓 𝒀𝒐𝒖 🍿</h1>
        <p>عالم الأفلام بين يديك</p>
      </header>

      <section className="hero">
        <h2>اكتشف عالم الأفلام</h2>
        <p>اختر فيلمك القادم واستمتع بالمشاهدة</p>
      </section>

      <input
        className="search"
        placeholder="ابحث عن فيلم..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="heading">التصنيفات 🎬</h2>

      <div style={{
        display: "flex",
        gap: "10px",
        overflowX: "auto",
        padding: "10px 0 20px"
      }}>
        {genres.map((item) => (
          <button
            key={item.id}
            onClick={() => setGenre(String(item.id))}
            style={{
              padding: "11px 18px",
              border: "1px solid #e50914",
              borderRadius: "20px",
              background: genre === String(item.id) ? "#e50914" : "#191919",
              color: "white",
              whiteSpace: "nowrap",
              cursor: "pointer"
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      <h2 className="heading">الأفلام 🍿</h2>

      {loading && <p>جاري تحميل الأفلام...</p>}
      {error && <p>{error}</p>}

      <section className="movies">
        {filteredMovies.map((movie) => (
          <article className="movie" key={movie.id}>
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : ""
              }
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
            <p>⭐ {movie.vote_average?.toFixed(1) || "غير متوفر"}</p>
            <p>{movie.release_date || "غير متوفر"}</p>
          </article>
        ))}
      </section>

      {!loading && !error && filteredMovies.length === 0 && (
        <p>لا توجد أفلام مطابقة.</p>
      )}

      <footer>For You Cinema © 2026</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
