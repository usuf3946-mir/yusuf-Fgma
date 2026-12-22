import Benefits from "./components/home/Benefits";
import CategoryList from "./components/home/CategoryList";
import HeroBanner from "./components/home/HeroBanner";

export default function HomePage() {
  return (
    <main className="mx-auto mt-8 max-w-6xl px-5">
      <div className="flex gap-8"><CategoryList /><HeroBanner /></div>
      <section className="mt-14 border-b border-gray-200 pb-5">
        <p className="text-sm font-semibold text-red-600">Наш сервис</p>
        <h2 className="mt-2 text-3xl font-bold">Почему выбирают FastCart?</h2>
      </section>
      <Benefits />
    </main>
  );
}
