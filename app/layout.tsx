import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-stone-800 flex flex-col min-h-screen">
        <header className="shadow-sm p-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-orange-700">Caffy</Link>
          <nav className="space-x-6 text-gray-500">
            <Link href="/menu" className='hover:text-zinc-100'>Меню</Link>
            <Link href="/about" className='hover:text-zinc-100'>О нас</Link>
            <Link href="/contacts" className='hover:text-zinc-100'>Где мы</Link>
            <Link href="/profile" className='hover:text-zinc-100'>Профиль</Link>
          </nav>
        </header>
        <div className='w-full h-0.5 bg-slate-50'></div>
        <main className="flex-grow container mx-auto p-8">{children}</main>
        <footer className="bg-stone-800 text-white p-6 text-center">
          <p>© 2023 Caffy Coffee. Все права защищены.</p>
        </footer>
      </body>
    </html>
  )
}
