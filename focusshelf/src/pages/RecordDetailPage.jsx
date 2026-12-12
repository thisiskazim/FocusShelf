import { Link, useParams } from 'react-router'
import Header from '../components/Header'
import TaskList from '../components/TaskList'

function RecordDetailPage({
  records,
  loadError,
  saveError,
  persistRecords,
}) {
  const { id } = useParams()

  const record = records.find((item) => item.id === id)

  function updateTasks(updatedTasks) {
    let status = record.status

    if (updatedTasks.length > 0) {
      const completedCount = updatedTasks.filter(
        (task) => task.completed
      ).length

      if (completedCount === updatedTasks.length) {
        status = 'Tamamlandı'
      } else if (completedCount > 0) {
        status = 'Devam Ediyor'
      } else {
        status = 'Bekliyor'
      }
    }

    const updatedRecords = records.map((item) =>
      item.id === record.id
        ? {
            ...item,
            tasks: updatedTasks,
            status,
          }
        : item
    )

    return persistRecords(updatedRecords)
  }

  function handleAddTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    }

    return updateTasks([...record.tasks, newTask])
  }

  function handleToggleTask(taskId) {
    const updatedTasks = record.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            completed: !task.completed,
          }
        : task
    )

    updateTasks(updatedTasks)
  }

  function handleDeleteTask(taskId) {
    const updatedTasks = record.tasks.filter(
      (task) => task.id !== taskId
    )

    updateTasks(updatedTasks)
  }

  const totalTasks = record?.tasks.length ?? 0

  const completedTasks =
    record?.tasks.filter((task) => task.completed).length ?? 0

  const progress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-4xl px-6 py-8">
        <Link
          to="/"
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Kayıtlarıma Dön
        </Link>

        {saveError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {saveError}
          </div>
        )}

        {loadError ? (
          <div className="mt-6 rounded-xl bg-red-50 p-6 text-red-700">
            Saklanan veriler okunamadı.
          </div>
        ) : !record ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            Aradığınız kayıt bulunamadı.
          </div>
        ) : (
          <>
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                  {record.category}
                </span>

                <span className="rounded-md bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                  {record.priority} Öncelik
                </span>

                <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {record.status}
                </span>
              </div>

              <h2 className="break-words text-3xl font-bold text-slate-800">
                {record.title}
              </h2>

              {record.note && (
                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-500">
                  {record.note}
                </p>
              )}

              <div className="mt-8 border-t border-slate-100 pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">
                    Çalışma İlerlemesi
                  </h3>

                  <span className="text-lg font-bold text-indigo-600">
                    %{progress}
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Çalışma ilerlemesi"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="h-3 overflow-hidden rounded-full bg-slate-200"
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

                <p className="mt-3 text-sm text-slate-500">
                  {completedTasks} / {totalTasks} görev tamamlandı
                </p>

                {progress === 100 && (
                  <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
                    Tebrikler! Tüm görevleri tamamladınız.
                  </div>
                )}
              </div>
            </section>

            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <TaskList
                tasks={record.tasks}
                onAdd={handleAddTask}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default RecordDetailPage