"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/images/industrial1.jpg", alt: "Fábrica de frenos industriales" },
  { src: "/images/industrial2.jpg", alt: "Proceso de manufactura de embragues" },
  { src: "/images/industrial3.jpg", alt: "Camiones en carretera" },
  { src: "/images/industrial4.jpg", alt: "Equipo de pruebas de fricción" },
  { src: "/images/industrial5.jpg", alt: "Laboratorio de calidad Mafricción" },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const count = images.length;
  const intervalRef = useRef(null);

  // ✅ Funciones
  const next = () => setCurrent((p) => (p + 1) % count);
  const prev = () => setCurrent((p) => (p - 1 + count) % count);

  // ✅ Autoplay seguro
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % count);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [count]);

  // Reinicia el autoplay después de usar las flechas
  const handleNext = () => {
    next();
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % count);
    }, 5000);
  };

  const handlePrev = () => {
    prev();
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % count);
    }, 5000);
  };

  return (
    <section className="relative w-full h-[70vh] md:h-[90vh] overflow-hidden bg-[#0b2340]">
      {/* Imagen actual */}
      <img
        src={images[current].src}
        alt={images[current].alt}
        className="absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-700 ease-in-out"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Flechas */}
      <button
        onClick={handlePrev}
        className="absolute z-20 left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition"
        aria-label="Anterior"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={handleNext}
        className="absolute z-20 right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition"
        aria-label="Siguiente"
      >
        <ChevronRight size={28} />
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className={`w-3 h-3 rounded-full transition-all ${
              current === i ? "bg-white" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Texto */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6 z-10">
        <h2 className="text-3xl md:text-5xl font-bold drop-shadow-md transition-opacity duration-500 ease-in-out">
          {images[current].alt}
        </h2>
      </div>
    </section>
  );
}
