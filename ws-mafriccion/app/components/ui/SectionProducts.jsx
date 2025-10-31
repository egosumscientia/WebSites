"use client";

import { motion } from "framer-motion";
import { Button } from "./button";
import { Card, CardContent } from "./card";
import { ArrowRight, Disc, Package, Settings } from "lucide-react";

const productos = [
  {
    title: "Bandas",
    desc: "Alta resistencia para sistemas de freno industrial.",
    icon: <Disc className="w-6 h-6 text-blue-700" />,
  },
  {
    title: "Bloques",
    desc: "Materiales semi-metálicos de máxima fricción.",
    icon: <Package className="w-6 h-6 text-blue-700" />,
  },
  {
    title: "Embragues",
    desc: "Pastas con fibra de vidrio para mayor duración.",
    icon: <Settings className="w-6 h-6 text-blue-700" />,
  },
];

export default function SectionProducts() {
  return (
    <section
      id="productos"
      className="py-20 bg-gradient-to-b from-blue-100 to-blue-200/60 relative overflow-hidden"
    >

      {/* Fondo decorativo sutil */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-blue-50/40" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Encabezado */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-[#0b2340] mb-3">
            Nuestros Productos
          </h3>
          <p className="text-gray-600 text-lg">
            Durabilidad, desempeño y tecnología en cada componente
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
          {productos.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="shadow-lg border border-gray-100 rounded-2xl hover:shadow-2xl transition-all duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-4">{item.icon}</div>
                  <h4 className="text-xl font-semibold text-blue-800 mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-6">{item.desc}</p>
                  <Button
                    variant="outline"
                    className="text-blue-700 border-blue-600 hover:bg-blue-50 flex items-center justify-center mx-auto"
                  >
                    Ver más
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
