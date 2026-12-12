import { useState } from 'react'
import Header from '../components/Header'
import RecordForm from '../components/RecordForm'
import RecordList from '../components/RecordList'

function HomePage({
  records,
  loadError,
  saveError,
  persistRecords,
  clearSaveError,
}) {
  const [editingRecord, setEditingRecord] = useState(null)

function handleAddRecord(formData) {
  const newRecord = {
    ...formData,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    tasks: [],
  }

  return persistRecords([newRecord, ...records])
}

function handleEditRecord(record) {
  setEditingRecord(record)
  clearSaveError()
}

 function handleUpdateRecord(formData) {
  if (!editingRecord) return false

  const updatedRecords = records.map((record) =>
    record.id === editingRecord.id
      ? {
          ...record,
          ...formData,
          status:
            record.tasks.length > 0
              ? record.status
              : formData.status,
        }
      : record
  )

  const success = persistRecords(updatedRecords)

  if (success) {
    setEditingRecord(null)
  }

  return success
}

  function handleDeleteRecord(id) {
    const confirmed = window.confirm(
      'Bu kaydı silmek istediğinizden emin misiniz?'
    )

    if (!confirmed) return

    const updatedRecords = records.filter(
      (record) => record.id !== id
    )

    const success = persistRecords(updatedRecords)

    if (success && editingRecord?.id === id) {
      setEditingRecord(null)
    }
  }

function handleCancelEdit() {
  setEditingRecord(null)
  clearSaveError()
}

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Çalışma Alanım
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Çalışmalarınızı ve okumalarınızı tek bir yerden yönetin.
          </p>
        </section>

        {loadError && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            Saklanan veriler okunamadı. Veri kaybını önlemek için
            kayıt işlemleri durduruldu.
          </div>
        )}

        {saveError && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {saveError}
          </div>
        )}

        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mb-5 text-lg font-semibold text-slate-800">
                {editingRecord ? 'Kaydı Düzenle' : 'Yeni Kayıt'}
              </h2>

              <RecordForm
                key={editingRecord?.id ?? 'new'}
                editingRecord={editingRecord}
                onSubmit={
                  editingRecord
                    ? handleUpdateRecord
                    : handleAddRecord
                }
                onCancel={handleCancelEdit}
                disabled={loadError}
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Kayıtlarım
              </h2>

              {!loadError && (
                <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                  {records.length} kayıt
                </span>
              )}
            </div>

            {!loadError && (
              <RecordList
                records={records}
                onEdit={handleEditRecord}
                onDelete={handleDeleteRecord}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default HomePage