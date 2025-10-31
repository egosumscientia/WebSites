"use client";

import { Button } from "./button";
import { Card, CardContent } from "./card";

export default function SectionProducts() {
  const productos = [
    { title: "Bandas", desc: "Alta resistencia para sistemas de freno industrial." },
    { title: "Bloques", desc: "Materiales semi-metálicos de máxima fricción." },
    { title: "Embragues", desc: "Pastas con fibra de vidrio para mayor duración." },
  ];

  return (
    <section id="productos" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h3 className="text-3xl font-bold text-[#0b2340] mb-2">Nuestros Productos</h3>
        <p className="text-gray-600">
          Durabilidad, desempeño y tecnología en cada componente
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {productos.map((item, i) => (
          <Card
            key={i}
            className="shadow-lg border border-gray-100 hover:shadow-xl transition"
          >
            <CardContent className="p-6">
              <h4 className="text-xl font-semibold text-[#0b2340] mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
              <Button
                variant="outline"
                className="text-blue-600 border-blue-500 hover:bg-blue-50"
              >
                Ver más
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
