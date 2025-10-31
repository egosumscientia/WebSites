"use client";

import Image from "next/image";
import Link from "next/link";
import MobileMenuDrawer from "./MobileMenuDrawer";
import DropdownMenu from "./ui/DropdownMenu";

export default function Header() {
  const empresaItems = [
    { label: "Historia", href: "#historia" },
    { label: "Misión y Visión", href: "#mision-vision" },
    { label: "Nuestro Equipo", href: "#equipo" },
    { label: "Certificaciones ISO", href: "#certificaciones" },
  ];

  const productosItems = [
    { label: "Bandas para freno", href: "#bandas" },
    { label: "Pastas de embrague", href: "#pastas" },
    { label: "Pegantes Industriales", href: "#pegantes" },
    { label: "Materiales sin asbesto", href: "#sin-asbesto" },
  ];

  const calidadItems = [
    { label: "Control de calidad", href: "#control" },
    { label: "Tecnología aplicada", href: "#tecnologia" },
    { label: "Pruebas de fricción", href: "#pruebas" },
  ];

  const contactoItems = [
    { label: "Formulario de contacto", href: "#formulario" },
    { label: "Ubicación", href: "#ubicacion" },
    { label: "Distribuidores", href: "#distribuidores" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-[#0b2340] text-white shadow-md z-[9999]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="relative w-36 h-10 md:w-44 md:h-12">
            <Image
              src="/images/mafriccion-logo.png"
              alt="Mafricción S.A. logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Menú principal con dropdowns */}
        <nav className="hidden md:flex items-center space-x-8">
          <DropdownMenu title="Nuestra Empresa" items={empresaItems} />
          <DropdownMenu title="Productos" items={productosItems} />
          <DropdownMenu title="Calidad y Tecnología" items={calidadItems} />
          <DropdownMenu title="Contáctenos" items={contactoItems} />
        </nav>

        {/* Menú móvil */}
        <MobileMenuDrawer />
      </div>
    </header>
  );
}
