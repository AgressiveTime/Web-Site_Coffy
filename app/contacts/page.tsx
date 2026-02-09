export default function Contacts() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-50">Контакты</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <p className="text-zinc-400"><strong>Адрес:</strong> ул. Кофейная, д. 42</p>
          <p className="text-zinc-400"><strong>Часы работы:</strong> 08:00 – 22:00 ежедневно</p>
          <p className="text-zinc-400"><strong>Телефон:</strong> +7 (999) 000-00-00</p>
        </div>
        <div className="w-full h-64 bg-zinc-900 rounded-lg flex items-center justify-center">
          Карта (Яндекс/Google)
        </div>
      </div>
    </div>
  )
}
