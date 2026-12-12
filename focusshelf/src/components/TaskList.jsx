import { useState } from 'react'

function TaskList({ tasks, onAdd, onToggle, onDelete }) {
  const [title, setTitle] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) return

    const success = onAdd(title.trim())

    if (success) {
      setTitle('')
    }
  }

  return (
    <section>
      <h3 className="mb-4 text-lg font-semibold text-slate-800">
        Yapılacaklar
      </h3>

      <form
        onSubmit={handleSubmit}
        className="mb-6 flex gap-2"
      >
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Yeni görev yazın..."
          aria-label="Yeni görev"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          required
        />

        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
        >
          + Ekle
        </button>
      </form>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-500">
          Henüz görev eklenmedi.
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition ${
                task.completed
                  ? 'border-emerald-200 bg-emerald-50'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-emerald-600"
                />

                <span
                  className={`min-w-0 break-words text-sm ${
                    task.completed
                      ? 'text-slate-400 line-through'
                      : 'text-slate-700'
                  }`}
                >
                  {task.title}
                </span>
              </label>

              <button
                type="button"
                onClick={() => onDelete(task.id)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
              >
                Sil
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TaskList