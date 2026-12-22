const categories = [
  "Женская одежда", "Мужская одежда", "Электроника", "Дом и интерьер",
  "Спорт и отдых", "Игрушки", "Продукты", "Красота и здоровье",
];

export default function CategoryList() {
  return (
    <aside className="hidden w-52 shrink-0 border-r border-gray-200 pr-5 md:block">
      <h2 className="mb-5 text-lg font-bold">Категории</h2>
      <ul className="space-y-4 text-sm text-gray-600">
        {categories.map((category) => <li key={category} className="cursor-pointer transition hover:translate-x-1 hover:text-red-600">{category}</li>)}
      </ul>
    </aside>
  );
}
