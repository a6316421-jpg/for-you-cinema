
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => {
        if (!res.ok) throw new Error("تعذر تحميل الأفلام");
        return res.json();
      })
      .then((data) => setMovies(data.results || []))
      .catch(() => setError("تعذر تحميل الأفلام، حاول مرة أخرى"))
      .finally(() => setLoading(false));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app">
      <header className="header">
        <h1>𝑭𝒐𝒓 𝒀𝒐𝒖 🍿</h1>
        <p>كل ما تحب مشاهدته في مكان واحد</p>
      </header>

      <section className="hero">
        <h2>اكتشف عالم الأفلام</h2>
        <p>استمتع باكتشاف أحدث وأشهر الأفلام</p>
      </section>

      <input
        className="search"
        placeholder="ابحث عن فيلم..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="heading">الأفلام الشائعة 🎬</h2>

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
            <p>{movie.release_date || "تاريخ غير متوفر"}</p>
          </article>
        ))}
      </section>

      {!loading && !error && filteredMovies.length === 0 && (
        <p>لا توجد أفلام مطابقة للبحث.</p>
      )}

      <footer>For You Cinema © 2026</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
