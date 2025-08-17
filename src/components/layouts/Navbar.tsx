"use client";

import { navLinks } from "@/lib/navLinks";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((v) => !v);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 via-black/50 to-transparent">
        <div className="mx-auto max-w-[90rem] px-20 py-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[0.3rem]">
              <Image
                src="/logo.svg"
                alt="LifetimeArt Logo"
                width={40}
                height={40}
              />
              <span className="font-manrope text-[1.45rem] font-medium text-white">
                LifetimeArt
              </span>
            </div>

            <ul className="hidden items-center gap-[1.875rem] md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative px-4 py-2 text-base font-medium text-white group"
                  >
                    {link.label}
                    <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={toggleSidebar}
              className="md:hidden text-white"
              aria-label="Toggle menu"
            >
              {isSidebarOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        navLinks={navLinks}
      />
    </>
  );
}
