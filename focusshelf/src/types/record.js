/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {boolean} completed
 */

/**
 * @typedef {Object} Record
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {string} priority
 * @property {string} note
 * @property {string} status
 * @property {string} createdAt
 * @property {Task[]} tasks
 */

export const CATEGORIES = [
  'Kitap',
  'Eğitim',
  'Makale',
  'Proje',
  'Diğer',
]

export const PRIORITIES = [
  'Düşük',
  'Orta',
  'Yüksek',
]

export const STATUSES = [
  'Bekliyor',
  'Devam Ediyor',
  'Tamamlandı',
]