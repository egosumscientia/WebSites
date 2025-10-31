import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function MobileMenuDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  // Bloqueo de scroll al abrir el menú
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // Enlaces del menú
  const navLinks = [
    { label: "Nuestra Empresa", href: "#empresa" },
    { label: "Productos", href: "#productos" },
    { label: "Calidad y Tecnología", href: "#calidad" },
    { label: "Contáctenos", href: "#contacto" },
  ];

  return (
    <div className="md:hidden">
      {/* Icono Hamburguesa / X */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white p-2 focus:outline-none z-50 relative"
        aria-label="Abrir menú móvil"
      >
        <motion.div
          initial={false}
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: { rotate: 180 },
            closed: { rotate: 0 },
          }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </motion.div>
      </button>

      {/* Overlay difuminado */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
          />
        )}
      </AnimatePresence>

      {/* Drawer lateral derecho */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: "30%", opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 right-0 h-full w-[70%] bg-[#0b2340]/95 border-l-4 border-blue-700 shadow-lg z-50 flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.05, color: "#3b82f6" }}
                className="text-white uppercase tracking-wide text-xl font-semibold transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
