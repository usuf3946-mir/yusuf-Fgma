import { ArrowRight } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="flex min-h-[330px] flex-1 items-center justify-between gap-5 overflow-hidden bg-black px-7 py-9 text-white sm:px-12">
      <div className="z-10 max-w-md">
        <p className="mb-5 text-lg">Новая коллекция</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Технологии для твоего стиля</h1>
        <p className="mt-4 text-sm text-gray-300">Выбирай любимые устройства и заказывай онлайн.</p>
        <a href="/about" className="mt-7 inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-semibold hover:text-red-300">Узнать больше <ArrowRight size={17} /></a>
      </div>
      <img src="/iphone.png" alt="Смартфон из новой коллекции" className="hidden w-[42%] max-w-sm object-contain sm:block" />
    </section>
  );
}
