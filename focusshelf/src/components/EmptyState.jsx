function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-8 w-8 text-indigo-600"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 7v14M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13h-5a4 4 0 0 0-4 3 4 4 0 0 0-4-3H3Z"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-slate-700">
        Henüz kayıt bulunmuyor
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Çalışmak veya okumak istediğiniz içerikleri ekleyerek
        başlayabilirsiniz.
      </p>
    </div>
  )
}

export default EmptyState