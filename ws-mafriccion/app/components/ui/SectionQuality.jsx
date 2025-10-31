"use client";

import { motion } from "framer-motion";

export default function SectionQuality() {
  const items = [
    "Planta de Producción",
    "Investigación y Desarrollo",
    "Certificación de Calidad",
  ];

  return (
    <section id="calidad" className="relative bg-gray-100 py-16 overflow-hidden">
      <motion.div
        initial={{ backgroundPositionY: "0%" }}
        animate={{ backgroundPositionY: "10%" }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        style={{
          backgroundImage: 'url(/images/industrial4.jpg)',
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 opacity-40"
      />
      <div className="relative max-w-6xl mx-auto text-center mb-12">
        <h3 className="text-3xl font-bold text-[#0b2340] mb-2">
          Calidad y Tecnología
        </h3>
        <p className="text-gray-700 font-medium">
          Innovación constante en procesos de fricción, certificaciones y control técnico.
        </p>
      </div>
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {items.map((text, i) => (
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
  );
}
