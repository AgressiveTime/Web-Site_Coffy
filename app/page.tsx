import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center space-y-6 py-12 rounded-2xl bg-slate-900">
      <h1 className="text-5xl font-extrabold text-zinc-100">Лучший кофе в твоем городе</h1>
      <p className="text-xl max-w-md text-zinc-400">Пробуждаем чувства каждой каплей свежеобжаренного зерна.</p>
      <Link href="/menu" className="bg-orange-600 text-white px-8 py-3 rounded-full text-lg hover:bg-orange-700 transition">
        Посмотреть меню
      </Link>
      <div className="relative w-full max-w-2xl h-64 bg-stone-200 rounded-2xl overflow-hidden">
        <Image
          src="/images/coffee-101-art.jpg"
          alt="Кофе арт"
          fill
          priority
          className="object-cover"
        />
      </div>
    </div >
  )
}
