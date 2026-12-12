import { useState } from 'react'
import { CATEGORIES, PRIORITIES, STATUSES } from '../types/record'

const initialForm = {
  title: '',
  category: 'Kitap',
  priority: 'Orta',
  note: '',
  status: 'Bekliyor',
}

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

function RecordForm({
  onSubmit,
  editingRecord = null,
  onCancel,
  disabled = false,
}) {
  const [form, setForm] = useState(() =>
    editingRecord
      ? {
          title: editingRecord.title,
          category: editingRecord.category,
          priority: editingRecord.priority,
          note: editingRecord.note,
          status: editingRecord.status,
        }
      : initialForm
  )

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
  event.preventDefault()

  if (!form.title.trim() || disabled) return

  const success = onSubmit({
    ...form,
    title: form.title.trim(),
    note: form.note.trim(),
  })

  if (success) {
    setForm(initialForm)
  }
}

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-medium"
        >
          Başlık
        </label>

        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Örn. React Hooks Öğren"
          className={inputClass}
          required
        />
      </div>

      <div>
        <label
          htmlFor="category"
          className="mb-1.5 block text-sm font-medium"
        >
          Kategori
        </label>

        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          className={inputClass}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="priority"
          className="mb-1.5 block text-sm font-medium"
        >
          Öncelik
        </label>

        <select
          id="priority"
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className={inputClass}
        >
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="status"
          className="mb-1.5 block text-sm font-medium"
        >
          Durum
        </label>

     <select
        id="status"
        name="status"
        value={form.status}
        onChange={handleChange}
        disabled={disabled || Boolean(editingRecord?.tasks?.length)}
        className={`${inputClass} disabled:bg-slate-100 disabled:text-slate-400`}
      >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
      </select>

{Boolean(editingRecord?.tasks?.length) && (
  <p className="mt-2 text-xs text-slate-500">
    Durum, görevlerin tamamlanma oranına göre otomatik güncellenir.
  </p>
)}
      </div>

      <div>
        <label
          htmlFor="note"
          className="mb-1.5 block text-sm font-medium"
        >
          Not (İsteğe bağlı)
        </label>

        <textarea
          id="note"
          name="note"
          value={form.note}
          onChange={handleChange}
          placeholder="Kısa bir açıklama ekleyin..."
          rows={4}
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={disabled || !form.title.trim()}
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        <div className="flex gap-2">
  <button
    type="submit"
    disabled={disabled || !form.title.trim()}
    className="flex-1 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
  >
    {editingRecord ? 'Değişiklikleri Kaydet' : '+ Kayıt Ekle'}
  </button>

  {editingRecord && (
    <button
      type="button"
      onClick={onCancel}
      className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
    >
      İptal
    </button>
  )}
</div>
      </button>
    </form>
  )
}

export default RecordForm