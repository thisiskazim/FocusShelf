import { CATEGORIES, PRIORITIES, STATUSES } from '../types/record'

const STORAGE_KEY = 'focusshelf_records'

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.completed === 'boolean'
  )
}

function isValidRecord(record) {
  return (
    record !== null &&
    typeof record === 'object' &&
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    typeof record.note === 'string' &&
    typeof record.createdAt === 'string' &&
    CATEGORIES.includes(record.category) &&
    PRIORITIES.includes(record.priority) &&
    STATUSES.includes(record.status) &&
    (
      record.tasks === undefined ||
      (
        Array.isArray(record.tasks) &&
        record.tasks.every(isValidTask)
      )
    )
  )
}

export function loadRecords() {
  const storedData = localStorage.getItem(STORAGE_KEY)

  if (storedData === null) {
    return []
  }

  const records = JSON.parse(storedData)

  if (!Array.isArray(records) || !records.every(isValidRecord)) {
    throw new Error('Kaydedilen veriler geçersiz.')
  }

  return records.map((record) => ({
    ...record,
    tasks: record.tasks ?? [],
  }))
}

export function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}