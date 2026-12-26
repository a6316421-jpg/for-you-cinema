
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main>
      <header>
        <h1>𝑭𝒐𝒓 𝒀𝒐𝒖 🍿</h1>
        <p>عالمك السينمائي يبدأ هنا</p>
      </header>

      <section className="hero">
        <h2>استمتع بوقتك</h2>
        <p>أفلام ومسلسلات وأنمي في مكان واحد</p>
        <button>استكشف الآن</button>
      </section>

      <h2>الأقسام</h2>
      <section className="categories">
        <div>🎬 الأفلام</div>
        <div>📺 المسلسلات</div>
        <div>🍥 الأنمي</div>
      </section>

      <footer>For You Cinema © 2026</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
