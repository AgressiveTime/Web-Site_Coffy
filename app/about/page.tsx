export default function About() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 leading-relaxed">
      <h1 className="text-3xl font-bold text-slate-50">О нашей кофейне</h1>
      <p className="text-zinc-400">Мы открылись в 2020 году с одной простой целью: делать кофе, который заставляет остановиться и насладиться моментом.</p>
      <h2 className="text-2xl font-semibold">Наши ценности</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li className="text-zinc-400">Прямые поставки зеленого зерна</li>
        <li className="text-zinc-400">Обжарка каждые 3 дня</li>
        <li className="text-zinc-400">Экологичная упаковка</li>
      </ul>
    </div>
  )
}
