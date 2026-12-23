import React, { useRef } from "react";
import "../styles/category.css";

export default function CategoryRow({ title = "Category", folder = "/categories/row1", count = 8 }) {
  const ref = useRef(null);
  const arr = Array.from({ length: count }, (_, i) => `${process.env.PUBLIC_URL}${folder}/c${i + 1}.jpg`);

  const slide = (dir = 1) => {
    if (!ref.current) return;
    const card = ref.current.querySelector(".cat-card");
    const step = (card ? card.offsetWidth + 12 : 162) * 3;
    ref.current.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section className="category container">
      <h3 className="cat-title">{title}</h3>
      <div className="cat-wrap">
        <button className="cat-arrow left" onClick={() => slide(-1)}>‹</button>
        <div className="cat-row" ref={ref}>
          {arr.map((src, idx) => (
            <div className="cat-card" key={idx}>
              <img src={src} alt={`cat-${idx}`} />
            </div>
          ))}
        </div>
        <button className="cat-arrow right" onClick={() => slide(1)}>›</button>
      </div>
    </section>
  );
}
