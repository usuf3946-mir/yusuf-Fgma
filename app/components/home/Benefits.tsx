import { Headphones, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  { icon: Truck, heading: "Быстрая доставка", detail: "Доставляем заказы в короткие сроки" },
  { icon: Headphones, heading: "Поддержка 24/7", detail: "Всегда готовы ответить на вопросы" },
  { icon: ShieldCheck, heading: "Гарантия качества", detail: "Надёжный сервис и помощь после покупки" },
];

export default function Benefits() {
  return (
    <section className="mx-auto mt-16 grid max-w-5xl gap-10 px-5 sm:grid-cols-3">
      {benefits.map(({ icon: Icon, heading, detail }) => (
        <article key={heading} className="flex flex-col items-center text-center">
          <div className="mb-4 rounded-full bg-gray-200 p-4"><div className="rounded-full bg-black p-3 text-white"><Icon size={25} /></div></div>
          <h2 className="font-bold">{heading}</h2>
          <p className="mt-2 text-sm text-gray-500">{detail}</p>
        </article>
      ))}
    </section>
  );
}
