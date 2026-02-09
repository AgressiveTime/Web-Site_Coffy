import Link from 'next/link'
import Image from 'next/image'

const menuItems = [
  { id: '1', name: 'Эспрессо', price: '150', desc: 'Классический крепкий кофе с плотной пенкой.', image: '/images/Espresso.jpg' },
  { id: '2', name: 'Капучино', price: '250', desc: 'Нежное сочетание эспрессо, молока и густой молочной пены.', image: '/images/cappuccino.jpg' },
  { id: '3', name: 'Латте Макиато', price: '280', desc: 'Трехслойный кофейный напиток с мягким сливочным вкусом.', image: '/images/latte.jpg' },
  { id: '4', name: 'Флэт Уайт', price: '270', desc: 'Двойная порция эспрессо с тонким слоем бархатистого молока.', image: '/images/flat-white.jpg' },
  { id: '5', name: 'Раф Кофе', price: '320', desc: 'Кофе со сливками и ванильным сахаром, взбитый до состояния крема.', image: '/images/raf.jpg' },
  { id: '6', name: 'Американо', price: '180', desc: 'Классический черный кофе на основе порции эспрессо и воды.', image: '/images/americano.jpg' },
  { id: '7', name: 'Матча Латте', price: '300', desc: 'Тонизирующий японский зеленый чай с добавлением молока.', image: '/images/matcha.jpg' },
  { id: '8', name: 'Круассан', price: '190', desc: 'Свежеиспеченная французская выпечка на сливочном масле.', image: '/images/cruanas.jpg' },
  { id: '9', name: 'Мокачино', price: '310', desc: 'Слоистый кофейный напиток с горячим шоколадом и пышной пеной.', image: '/images/mochaccino.jpg' }

];

export default function Menu() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 rounded-2xl">
      <div className="text-center  mb-12">
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Наше Меню</h1>
        <p className="text-stone-600 max-w-2xl mx-auto italic">От классического эспрессо до изысканных десертов — каждый найдет что-то по вкусу</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {menuItems.map(item => (
          <div key={item.id} className="group flex flex-col bg-zinc-950 text-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-900">
            {/* Контейнер для изображения */}
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm">
                <span className="font-bold text-stone-800">{item.price} ₽</span>
              </div>
            </div>

            {/* Контент карточки */}
            <div className="p-8 flex flex-col flex-grow">
              <h2 className="text-2xl font-serif font-bold text-stone-800 mb-3 group-hover:text-amber-800 transition-colors">
                {item.name}
              </h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-8 flex-grow">
                {item.desc}
              </p>

              <Link
                href={`/menu/${item.id}`}
                className="inline-flex items-center justify-center w-full py-4 bg-zinc-700 hover:bg-amber-800 text-white rounded-2xl transition-colors duration-300 font-medium tracking-wide"
              >
                Посмотреть подробнее
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
