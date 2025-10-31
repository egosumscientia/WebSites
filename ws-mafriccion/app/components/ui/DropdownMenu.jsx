"use client";

import { useState } from "react";
import Link from "next/link";

export default function DropdownMenu({ title, items }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`uppercase font-semibold text-sm tracking-wide transition-colors ${
          open ? "text-blue-400" : "hover:text-blue-400"
        }`}
      >
        {title}
      </button>

      <div
        className={`absolute left-0 mt-2 w-56 rounded-xl border border-[#1b3e66]/70
          bg-gradient-to-b from-[#112c4e] to-[#0b2340]
          text-white shadow-[0_8px_25px_rgba(0,0,0,0.4)]
          backdrop-blur-md z-[10000]
          transition-all duration-300 ease-out transform origin-top
          ${
            open
              ? "opacity-100 translate-y-0 scale-100 visible"
              : "opacity-0 -translate-y-2 scale-95 invisible"
          }`}
      >
        <ul className="py-2">
          {items.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="block px-4 py-2 text-sm hover:bg-blue-500/30 hover:pl-6 transition-all duration-200 rounded-md hover:shadow-[0_0_8px_rgba(59,130,246,0.5)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"></div>
      </div>
    </div>
  );
}
