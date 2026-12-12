import { Link } from 'react-router'
const priorityStyles = {
  Düşük: 'bg-slate-100 text-slate-600',
  Orta: 'bg-amber-100 text-amber-700',
  Yüksek: 'bg-red-100 text-red-700',
}

const statusStyles = {
  Bekliyor: 'bg-slate-100 text-slate-600',
  'Devam Ediyor': 'bg-blue-100 text-blue-700',
  Tamamlandı: 'bg-emerald-100 text-emerald-700',
}

function RecordCard({ record, onEdit, onDelete }) {
  const totalTasks = record.tasks.length

const completedTasks = record.tasks.filter(
  (task) => task.completed
).length

const progress =
  totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
          {record.category}
        </span>

        <span
          className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityStyles[record.priority]}`}
        >
          {record.priority} Öncelik
        </span>
      </div>

      <h3 className="text-lg font-semibold break-words text-slate-800">
        {record.title}
      </h3>

      {record.note && (
        <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap break-words text-slate-500">
          {record.note}
        </p>
      )}
      {totalTasks > 0 && (
  <div className="mt-5">
    <div className="mb-2 flex items-center justify-between">
      <span className="text-xs font-medium text-slate-500">
        Çalışma İlerlemesi
      </span>

      <span
        className={`text-sm font-bold ${
          progress === 100
            ? 'text-emerald-600'
            : 'text-indigo-600'
        }`}
      >
        %{progress}
      </span>
    </div>

    <div
      role="progressbar"
      aria-label="Çalışma ilerlemesi"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="h-2 overflow-hidden rounded-full bg-slate-100"
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          progress === 100
            ? 'bg-emerald-500'
            : 'bg-indigo-600'
        }`}
        style={{ width: `${progress}%` }}
      />
    </div>

    <p className="mt-2 text-xs text-slate-500">
      {completedTasks} / {totalTasks} görev tamamlandı
    </p>
  </div>
)}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
        >
          {record.status}
        </span>

        <span className="text-xs text-slate-500">
          {new Date(record.createdAt).toLocaleDateString('tr-TR')}
        </span>
      </div>
      <Link
  to={`/records/${record.id}`}
  className="mt-4 block w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
>
  Detaya Git →
</Link>

      <div className="mt-4 flex gap-2">
        
        <button
          type="button"
          onClick={() => onEdit(record)}
          className="flex-1 rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
        >
          Düzenle
        </button>

        <button
          type="button"
          onClick={() => onDelete(record.id)}
          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          Sil
        </button>
      </div>
    </article>
  )
}

export default RecordCard