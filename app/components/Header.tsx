"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/Contact", label: "Contact" },
  { href: "/About", label: "About" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <img
            src='/fastcart.png'
            width={150}
            height={40}
          />
        </Link>

        <nav className="flex items-center gap-10" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base  hover:text-black ${
                  isActive
                    ? "font-semibold text-black underline underline-offset-4"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}