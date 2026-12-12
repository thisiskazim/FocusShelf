function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
            FS
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Focus<span className="text-indigo-600">Shelf</span>
            </h1>

            <p className="text-sm text-slate-500">
              Kişisel çalışma ve okuma takip uygulaması
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header