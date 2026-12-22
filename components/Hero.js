"use client";

import { useEffect, useState } from "react";
import { slides } from "../lib/content";

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((v) => (v + 1) % slides.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          className={`hero-slide ${i === active ? "active" : ""}`}
          aria-hidden={i !== active}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ))}

      <div className="hero-content">
        <h1>{slides[active].title}</h1>
        <p>{slides[active].text}</p>
        <a href="#contact" className="btn">
          Get in Touch
        </a>
      </div>

      <div className="hero-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            className={i === active ? "active" : ""}
            aria-label={`Show slide ${i + 1}: ${slide.title}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
