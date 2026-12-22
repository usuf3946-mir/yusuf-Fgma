import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row">
      <section className="w-full rounded-lg p-7 shadow-md md:w-80">
        <div className="mb-9">
          <div className="mb-4 flex items-center gap-3"><Phone className="text-red-600" /><h2 className="text-xl font-semibold">Позвоните нам</h2></div>
          <p className="text-sm text-gray-600">Мы готовы помочь вам с 09:00 до 18:00.</p>
          <p className="mt-3 text-sm">Телефон: +992 900 000 000</p>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-3"><Mail className="text-red-600" /><h2 className="text-xl font-semibold">Напишите нам</h2></div>
          <p className="text-sm text-gray-600">Оставьте сообщение, и мы свяжемся с вами.</p>
          <p className="mt-3 text-sm">Email: support@fastcart.com</p>
        </div>
      </section>
      <form className="flex-1 rounded-lg p-7 shadow-md">
        <div className="grid gap-4 sm:grid-cols-3">
          <input required type="text" placeholder="Ваше имя" className="rounded bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400" />
          <input required type="email" placeholder="Ваш Email" className="rounded bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400" />
          <input type="tel" placeholder="Телефон" className="rounded bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400" />
        </div>
        <textarea required placeholder="Ваше сообщение" rows={7} className="mt-5 w-full resize-y rounded bg-gray-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400" />
        <button type="button" className="mt-5 rounded bg-red-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-red-700">Отправить сообщение</button>
      </form>
    </main>
  );
}
