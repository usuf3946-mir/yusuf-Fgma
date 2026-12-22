"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, UserRound } from "lucide-react";

const links = [
  { href: "/", title: "Главная" },
  { href: "/about", title: "О нас" },
  { href: "/contact", title: "Контакты" },
];

export default function Header() {
  const currentPath = usePathname();

  return (
    <>
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Скидки до 10% на выбранные товары — успей заказать!
      </div>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-5">
          <Link href="/" aria-label="FastCart — главная">
            <img src="/fastcart.png" alt="FastCart" className="w-32" />
          </Link>
          <nav className="flex items-center gap-5 sm:gap-9">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm transition hover:text-red-600 ${currentPath === link.href ? "font-bold text-red-600" : "text-gray-700"}`}>
                {link.title}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-4 sm:flex">
            <button aria-label="Поиск" className="rounded-full bg-gray-100 p-2"><Search size={19} /></button>
            <button aria-label="Корзина" className="rounded-full bg-gray-100 p-2"><ShoppingBag size={19} /></button>
            <button aria-label="Профиль" className="rounded-full bg-gray-100 p-2"><UserRound size={19} /></button>
          </div>
        </div>
      </header>
    </>
  );
}
