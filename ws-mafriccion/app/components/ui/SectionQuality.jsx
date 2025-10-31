"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FlaskRound, Factory } from "lucide-react";

export default function SectionQuality() {
  const items = [
    {
      title: "Planta de Producción",
      icon: <Factory className="w-6 h-6 text-blue-700" />,
      desc: "Tecnología avanzada y procesos automatizados para garantizar uniformidad y precisión en cada pieza.",
    },
    {
      title: "Investigación y Desarrollo",
      icon: <FlaskRound className="w-6 h-6 text-blue-700" />,
      desc: "Innovación constante en materiales y procesos de fricción para alcanzar el máximo rendimiento.",
    },
    {
      title: "Certificación de Calidad",
      icon: <ShieldCheck className="w-6 h-6 text-blue-700" />,
      desc: "Cumplimos con normas internacionales de calidad y control técnico en cada etapa de producción.",
    },
  ];

  return (
    <section id="calidad" className="relative py-20 bg-[#0b2340] text-white overflow-hidden">
      {/* Fondo animado */}
      <motion.div
        initial={{ backgroundPositionY: "0%" }}
        animate={{ backgroundPositionY: "15%" }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        style={{
          backgroundImage: "url(/images/industrial4.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 opacity-30"
      />

      {/* Capa de color azul */}
      <div className="absolute inset-0 bg-blue-950/70" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-3 text-white">
            Calidad y Tecnología
          </h3>
          <p className="text-gray-200 text-lg">
            Innovación constante en procesos de fricción, certificaciones y control técnico.
          </p>
        </motion.div>

        {/* Tarjetas */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-left hover:bg-white/20 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-4 gap-3">
                {item.icon}
                <h4 className="text-xl font-semibold text-white">{item.title}</h4>
              </div>
              <p className="text-gray-200 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
