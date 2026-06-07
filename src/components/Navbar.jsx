"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Menu, X, BriefcaseBusiness } from "lucide-react";

const menuItems = [
  {
    name: "Browse Jobs",
    href: "/jobs",
  },
  {
    name: "Companies",
    href: "/companies",
  },
  {
    name: "Recruiters",
    href: "/recruiters",
  },
  {
    name: "Pricing",
    href: "/pricing",
  },
];

export default function AppNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white">
            <BriefcaseBusiness size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">HireLoop</h1>

            <p className="text-xs text-gray-400">Smart Hiring Platform</p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <div className="hidden items-center gap-10 lg:flex">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-300 transition hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Side */}

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="text-gray-300 hover:text-white transition"
          >
            Sign In
          </Link>

          <Button
            as={Link}
            href="/register"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 text-white"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Button */}

        <button onClick={() => setOpen(!open)} className="lg:hidden text-white">
          {open ?
            <X size={28} />
          : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t border-white/10 bg-black/95 lg:hidden">
          <div className="flex flex-col p-5">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="py-3 text-gray-300 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="mt-5 flex flex-col gap-3">
              <Button
                as={Link}
                href="/login"
                variant="bordered"
                className="w-full"
              >
                Sign In
              </Button>

              <Button
                as={Link}
                href="/register"
                className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
