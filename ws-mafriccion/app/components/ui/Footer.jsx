export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#0b2340] text-white py-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold mb-2 text-blue-400">MAFRICCION S.A.</h4>
          <p className="text-sm">
            Calle 73A # 45 - 29, Autopista Sur, Itagüí - Antioquia, Colombia
          </p>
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
      <p className="text-center text-xs text-gray-400 mt-10">
        © 2025 Mafricción S.A. | Sitio web rediseñado
      </p>
    </footer>
  );
}
