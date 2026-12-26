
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
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("forYouFavorites")
      ) || [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem(
      "forYouFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    setLoading(true);

    fetch(genre ? `/api/movies?genre=${genre}` : "/api/movies")
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => setMovies(data.results || []))
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [genre]);

  const openMovie = async (movie) => {
    setSelectedMovie(movie);
    setDetailsLoading(true);

    try {
      const response = await fetch(`/api/movies?id=${movie.id}`);
      if (!response.ok) throw new Error();

      const data = await response.json();
      setSelectedMovie(data);
    } catch {
      setSelectedMovie(movie);
    } finally {
      setDetailsLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(old =>
      old.includes(id)
        ? old.filter(x => x !== id)
        : [...old, id]
    );
  };

  const displayedMovies = movies.filter(movie => {
    const matchesSearch = movie.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesFavorite = !showFavorites ||
      favorites.includes(movie.id);

    return matchesSearch && matchesFavorite;
  });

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
        onChange={e => setSearch(e.target.value)}
      />

      <button
        onClick={() => setShowFavorites(!showFavorites)}
        style={{
          background: showFavorites ? "#e50914" : "#191919",
          color: "white",
          border: "1px solid #e50914",
          padding: 12,
          borderRadius: 10,
          margin: "10px 0",
          cursor: "pointer"
        }}
      >
        ⭐ {showFavorites ? "عرض كل الأفلام" : "أفلامي المفضلة"}
        {" "}({favorites.length})
      </button>

      <h2 className="heading">التصنيفات 🎬</h2>

      <div style={{
        display: "flex",
        gap: 10,
        overflowX: "auto",
        padding: "10px 0 20px"
      }}>
        {genres.map(item => (
          <button
            key={item.id}
            onClick={() => {
              setGenre(String(item.id));
              setShowFavorites(false);
            }}
            style={{
              padding: "11px 18px",
              border: "1px solid #e50914",
              borderRadius: 20,
              background: genre === String(item.id)
                ? "#e50914"
                : "#191919",
              color: "white",
              whiteSpace: "nowrap",
              cursor: "pointer"
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      <h2 className="heading">
        {showFavorites ? "أفلامي المفضلة ⭐" : "الأفلام 🍿"}
      </h2>

      {loading && <p>جاري تحميل الأفلام...</p>}

      <section className="movies">
        {displayedMovies.map(movie => (
          <article
            className="movie"
            key={movie.id}
            onClick={() => openMovie(movie)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : ""}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
            <p>⭐ {movie.vote_average?.toFixed(1)}</p>
            <p>{movie.release_date}</p>
            <p style={{ color: "#e50914" }}>اضغط للتفاصيل</p>
          </article>
        ))}
      </section>

      {!loading && displayedMovies.length === 0 && (
        <p>لا توجد أفلام هنا حاليًا.</p>
      )}

      {selectedMovie && (
        <div
          onClick={() => setSelectedMovie(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.92)",
            zIndex: 1000,
            overflowY: "auto",
            padding: 15
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: 650,
              margin: "20px auto",
              background: "#191919",
              borderRadius: 15,
              padding: 20,
              color: "white"
            }}
          >
            <button onClick={() => setSelectedMovie(null)}>
              ✕ إغلاق
            </button>

            <img
              src={selectedMovie.poster_path
                ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`
                : ""}
              style={{
                width: "100%",
                maxHeight: 400,
                objectFit: "contain"
              }}
              alt={selectedMovie.title}
            />

            <h2>{selectedMovie.title}</h2>

            {detailsLoading ? (
              <p>جاري تحميل تفاصيل الفيلم...</p>
            ) : (
              <>
                <p>⭐ التقييم: {selectedMovie.vote_average?.toFixed(1) || "غير متوفر"}</p>
                <p>📅 الإصدار: {selectedMovie.release_date || "غير متوفر"}</p>
                <p>⏱️ المدة: {selectedMovie.runtime ? `${selectedMovie.runtime} دقيقة` : "غير متوفرة"}</p>
                <p>📖 قصة الفيلم:</p>
                <p>{selectedMovie.overview || "لا توجد قصة متاحة."}</p>
              </>
            )}

            <button
              onClick={() => toggleFavorite(selectedMovie.id)}
              style={{
                background: "#e50914",
                color: "white",
                border: 0,
                borderRadius: 8,
                padding: 12,
                marginTop: 15,
                cursor: "pointer"
              }}
            >
              {favorites.includes(selectedMovie.id)
                ? "★ إزالة من المفضلة"
                : "☆ أضف إلى المفضلة"}
            </button>
          </div>
        </div>
      )}

      <footer>For You Cinema © 2026</footer>

    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
