import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-black px-5 py-9 text-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xl font-bold">FastCart</p>
          <p className="mt-2 text-sm text-gray-400">Покупки проще, быстрее, удобнее.</p>
        </div>
        <div className="flex gap-6 text-sm text-gray-300">
          <Link href="/" className="hover:text-white">Главная</Link>
          <Link href="/about" className="hover:text-white">О нас</Link>
          <Link href="/contact" className="hover:text-white">Контакты</Link>
        </div>
        <p className="text-xs text-gray-400">© 2026 FastCart. Все права защищены.</p>
      </div>
    </footer>
  );
}
