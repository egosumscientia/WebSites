'use client';

'use client';

import React, { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MobileMenuDrawer from "./components/MobileMenuDrawer";


const images = [
  { src: "/images/industrial1.jpg", alt: "Fábrica de frenos industriales" },
  { src: "/images/industrial2.jpg", alt: "Proceso de manufactura de embragues" },
  { src: "/images/industrial3.jpg", alt: "Camiones en carretera" },
  { src: "/images/industrial4.jpg", alt: "Equipo de pruebas de fricción" },
];

export default function MafriccionHome() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);
  const goToSlide = (index) => setCurrent(index);

  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-[#0b2340] text-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-400">Ma</span>friccion
            <span className="text-sm font-normal ml-2">Duración · Confianza</span>
          </h1>
          <nav className="hidden md:flex space-x-6 text-sm uppercase font-semibold">
            <a href="#empresa" className="hover:text-blue-400">Nuestra Empresa</a>
            <a href="#productos" className="hover:text-blue-400">Productos</a>
            <a href="#calidad" className="hover:text-blue-400">Calidad y Tecnología</a>
            <a href="#contacto" className="hover:text-blue-400">Contáctenos</a>
          </nav>

          /* Menú móvil */
          <MobileMenuDrawer />

        </div>
      </header>

      {/* Espaciador para header fijo */}
      <div className="h-20"></div>

      {/* Carrusel con efecto Parallax y fondo aclarado */}
      <section className="relative w-full h-[70vh] md:h-[90vh] overflow-hidden bg-[#0b2340]">
        <AnimatePresence>
          {images.map((img, index) => (
            index === current && (
              <motion.img
                key={index}
                src={img.src}
                alt={img.alt}
                initial={{ opacity: 0, x: 80, scale: 1.05 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -80, scale: 1.05 }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
                className="absolute w-full h-full object-cover will-change-transform"
              />
            )
          ))}
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/20 transition-colors duration-700" />

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
        >
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6 drop-shadow-[0_2px_6px_rgba(255,255,255,0.4)]">
          <motion.h2
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            {images[current].alt}
          </motion.h2>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl text-sm uppercase font-semibold">
            Conozca más
          </Button>
        </div>
      </section>

      {/* Productos Destacados */}
      <section id="productos" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold text-[#0b2340] mb-2">Nuestros Productos</h3>
          <p className="text-gray-600">Durabilidad, desempeño y tecnología en cada componente</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Bandas", desc: "Alta resistencia para sistemas de freno industrial." },
            { title: "Bloques", desc: "Materiales semi-metálicos de máxima fricción." },
            { title: "Embragues", desc: "Pastas con fibra de vidrio para mayor duración." },
          ].map((item, i) => (
            <Card key={i} className="shadow-lg border border-gray-100 hover:shadow-xl transition">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-[#0b2340] mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <Button variant="outline" className="text-blue-600 border-blue-500 hover:bg-blue-50">
                  Ver más
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Calidad y Tecnología */}
      <section id="calidad" className="relative bg-gray-100 py-16 overflow-hidden">
        <motion.div
          initial={{ backgroundPositionY: "0%" }}
          animate={{ backgroundPositionY: "10%" }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          style={{
            backgroundImage: 'url(/images/industrial4.jpg)',
            backgroundSize: 'cover',
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center',
          }}
          className="absolute inset-0 opacity-40"
        />
        <div className="relative max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold text-[#0b2340] mb-2">Calidad y Tecnología</h3>
          <p className="text-gray-700 font-medium">
            Innovación constante en procesos de fricción, certificaciones y control técnico.
          </p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Planta de Producción",
            "Investigación y Desarrollo",
            "Certificación de Calidad",
          ].map((text, i) => (
            <div
              key={i}
              className="bg-white/90 p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100 backdrop-blur-sm"
            >
              <h4 className="text-lg font-semibold text-[#0b2340] mb-2">{text}</h4>
              <p className="text-gray-600 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. In hac habitasse platea dictumst.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <footer id="contacto" className="bg-[#0b2340] text-white py-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold mb-2 text-blue-400">MAFRICCION S.A.</h4>
            <p className="text-sm">Calle 73A # 45 - 29, Autopista Sur, Itagüí - Antioquia, Colombia</p>
          </div>
          <div>
            <h4 className="font-bold mb-2 text-blue-400">Contáctenos</h4>
            <p className="text-sm">Tel: (+57) 604 372 3853 - 604 371 2949</p>
            <p className="text-sm">Email: ventas@mafriccion.com</p>
          </div>
          <div>
            <h4 className="font-bold mb-2 text-blue-400">Síganos</h4>
            <p className="text-sm text-gray-300">Próximamente en redes sociales</p>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-10">© 2025 Mafricción S.A. | Sitio web rediseñado</p>
      </footer>
    </div>
  );
}
