const teamMembers = [
  { photo: "/m1.png", fullName: "Том Круз", position: "Основатель и председатель" },
  { photo: "/m2.png", fullName: "Эмма Уотсон", position: "Управляющий директор" },
  { photo: "/m3.png", fullName: "Уилл Смит", position: "Дизайнер продукта" },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold text-red-600">О компании</p>
          <h1 className="mb-6 text-4xl font-bold">Наша история</h1>
          <p className="leading-7 text-gray-600">FastCart — онлайн-магазин, созданный для удобных и понятных покупок. Мы собираем популярные товары в одном месте и стараемся сделать процесс заказа простым.</p>
          <p className="mt-4 leading-7 text-gray-600">Наша команда постоянно улучшает сервис, чтобы каждый покупатель мог быстро найти нужный товар и получить поддержку.</p>
        </div>
        <img src="/2g.png" alt="Команда и история компании" className="w-full rounded-lg object-cover" />
      </section>
      <section className="mt-20">
        <h2 className="mb-9 text-3xl font-bold">Наша команда</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {teamMembers.map((member) => <article key={member.fullName}>
            <div className="flex h-64 items-end justify-center overflow-hidden bg-gray-100"><img src={member.photo} alt={member.fullName} className="h-full object-contain" /></div>
            <h3 className="mt-4 text-2xl font-semibold">{member.fullName}</h3>
            <p className="mt-1 text-sm text-gray-500">{member.position}</p>
          </article>)}
        </div>
      </section>
    </main>
  );
}
