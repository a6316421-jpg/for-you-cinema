
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  { icon: "🎬", title: "الأفلام", desc: "أفلام عربية وأجنبية" },
  { icon: "📺", title: "المسلسلات", desc: "مسلسلات متنوعة" },
  { icon: "🍥", title: "الأنمي", desc: "عالم الأنمي" },
  { icon: "⚽", title: "المباريات", desc: "جميع الرياضات" }
];

function App() {
  const [search, setSearch] = React.useState("");

  return (
    <main className="app">
      <header className="header">
        <h1>𝑭𝒐𝒓 𝒀𝒐𝒖 🍿</h1>
        <p>كل ما تحب مشاهدته في مكان واحد</p>
      </header>

      <section className="hero">
        <span>WELCOME TO</span>
        <h2>عالم الترفيه يبدأ هنا</h2>
        <p>أفلام ومسلسلات وأنمي ومباريات</p>
      </section>

      <input
        className="search"
        placeholder="ابحث عن قسم..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="heading">استكشف الأقسام</h2>

      <section className="categories">
        {sections
          .filter((item) => item.title.includes(search))
          .map((item) => (
            <div className="category" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button onClick={() => alert("سيتم إضافة المحتوى قريباً")}>
                استكشف الآن
              </button>
            </div>
          ))}
      </section>

      <footer>𝑭𝒐𝒓 𝒀𝒐𝒖 © 2026</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
