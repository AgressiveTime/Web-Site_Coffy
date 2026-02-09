import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { use } from 'react'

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

export default function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  const item = menuItems.find(i => i.id === id);

  if (!item) notFound();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-stone-100 flex flex-col md:flex-row">
        <div className="relative w-full md:w-1/2 h-[450px] bg-stone-200">
          <Image 
            src={item.image} 
            alt={item.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="p-10 md:p-14 w-full md:w-1/2 flex flex-col justify-center">
          <h1 className="text-4xl font-serif font-bold text-stone-900 mb-6">{item.name}</h1>
          <p className="text-stone-500 text-lg mb-10 italic">{item.desc}</p>
          <div className="text-4xl font-light text-stone-900 mb-12">{item.price} ₽</div>

          <Link href="/menu" className="bg-stone-900 text-white py-5 rounded-2xl text-center hover:bg-stone-800 transition-all">
            ← Назад в меню
          </Link>
        </div>
      </div>
    </div>
  )
}
