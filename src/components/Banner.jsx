import { useState } from "react";

// Each slide is just text on a colored background, so we need no images
const slides = [
  { title: "Big Electronics Sale", text: "Up to 40% off on gadgets", color: "bg-blue-600" },
  { title: "New Jewelery Collection", text: "Shine on every occasion", color: "bg-purple-600" },
  { title: "Fresh Fashion Arrivals", text: "Men's and women's styles", color: "bg-emerald-600" },
];

function Banner() {
  // current: which slide is visible right now (0 = the first one)
  const [current, setCurrent] = useState(0);

  // Go to the next slide. After the last slide, go back to the first one
  const next = () => setCurrent((current + 1) % slides.length);

  // Go to the previous slide. Before the first slide, jump to the last one
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div className={`${slides[current].color} text-white text-center py-16 px-4 relative transition-colors`}>
      <h2 className="text-3xl font-bold">{slides[current].title}</h2>
      <p className="mt-2">{slides[current].text}</p>

      <button onClick={prev} className="absolute left-4 top-1/2 text-2xl">‹</button>
      <button onClick={next} className="absolute right-4 top-1/2 text-2xl">›</button>
    </div>
  );
}

export default Banner;