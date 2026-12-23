import React, { useRef } from "react";
import "../styles/trending.css";

const items = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  img: `${process.env.PUBLIC_URL}/trending/trending${i + 1}.jpg`,
}));

export default function Trending() {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (!rowRef.current) return;

    const card = rowRef.current.querySelector(".trend-card");
    const gap = 28;
    const scrollAmount = (card ? card.offsetWidth + gap : 260) * 1.6;

    rowRef.current.scrollBy({
      left: dir * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="trending-section">
      <h2 className="trending-title">Trending Now</h2>

      <div className="trending-wrap">
        {/* LEFT ARROW */}
        <button
          className="trend-arrow left"
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
        >
          ‹
        </button>

        {/* ROW */}
        <div className="trending-row" ref={rowRef}>
          {items.map((item) => (
            <div className="trend-card" key={item.id}>
              <img src={item.img} alt={`Trending ${item.id}`} />
              <span className="rank">{item.id}</span>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <button
          className="trend-arrow right"
          onClick={() => scroll(1)}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
}
