"use client";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-[#0b2340] text-white py-10 border-t border-blue-900"
    >
      <div className="w-full flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center text-center w-full max-w-4xl px-6">
          {/* Columna 1 */}
          <div className="max-w-xs">
            <h4 className="font-bold mb-2 text-blue-400">MAFRICCION S.A.</h4>
            <p className="text-sm leading-relaxed text-gray-300">
              Calle 73A #45 – 29, Autopista Sur, Itagüí – Antioquia, Colombia
            </p>
          </div>

          {/* Columna 2 */}
          <div className="max-w-xs">
            <h4 className="font-bold mb-2 text-blue-400">Contáctenos</h4>
            <p className="text-sm text-gray-300">
              Tel: (+57) 604 372 3853 – 604 371 2949
            </p>
            <p className="text-sm text-gray-300">
              Email:{" "}
              <a
                href="mailto:ventas@mafriccion.com"
                className="text-blue-400 hover:underline"
              >
                ventas@mafriccion.com
              </a>
            </p>
          </div>

          {/* Columna 3 */}
          <div className="max-w-xs">
            <h4 className="font-bold mb-2 text-blue-400">Síganos</h4>
            <p className="text-sm text-gray-400">
              Próximamente en redes sociales
            </p>
          </div>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="text-center text-xs text-gray-500 mt-10 pt-6 border-t border-blue-800">
        © {new Date().getFullYear()} Mafricción S.A. | Sitio web rediseñado
      </div>
    </footer>
  );
}
