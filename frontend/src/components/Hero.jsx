import { useState, useEffect } from 'react'
import { Link } from "react-router-dom";

const slides = [
  {
    tag: "amazing tour",
    destination: "Maldives",
    image: "/maldives.png",
    position: "bg-center",
    link: "/category/luxury/maldives-luxury-retreat",
  },
  {
    tag: "sacred journey",
    destination: "Kedarnath",
    image: "/kedar.png",
    position: "bg-center",
    link: "/category/pilgrimage/kedarnath",
  },
  {
    tag: "island paradise",
    destination: "Bali",
    image: "/bali.png",
    position: "bg-center",
    link: "/category/honeymoon/bali",
  },
  {
    tag: "divine pilgrimage",
    destination: "Tirupati",
    image: "/tirupati.png",
    position: "bg-center",
    link: "/category/pilgrimage/tirupati",
  },
];
export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1))
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background */}
      <div
        key={current}
        className={`absolute inset-0 bg-cover animate-hero-bg transition-all duration-700 ${slide.position ?? 'bg-center'}`}
        style={{ backgroundImage: `url('${slide.image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />

      {/* Content */}
      <div className="section-container relative z-10 text-center w-full flex flex-col items-center">
        {/* Script tag */}
        <p
          key={`tag-${current}`}
          className="text-white/90 mb-2 text-3xl sm:text-4xl animate-hero-subtitle"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          {slide.tag}
        </p>

        {/* Destination name */}
        <h1
          key={`title-${current}`}
          className="font-display font-semibold leading-[1.05] text-[64px] sm:text-8xl lg:text-[100px] text-white tracking-tight animate-hero-title drop-shadow-lg"
        >
          {slide.destination}
        </h1>

        {/* CTA */}
        <Link
          to={slide.link}
          className="mt-10 inline-flex items-center gap-3 border border-white/70 text-white px-10 py-4 text-sm font-medium tracking-widest uppercase hover:bg-white hover:text-ink transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-2xl"
        >
          Take Me There
          <span>→</span>
        </Link>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
          />
        ))}
      </div>
    </section>
  )
}