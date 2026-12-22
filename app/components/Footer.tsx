import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-600 sm:flex-row">
        <p>© 2026 fastcart. Все права защищены.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/Contact" className="hover:text-black">
            Contact
          </Link>
          <Link href="/About" className="hover:text-black">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}