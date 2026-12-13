/**
 * @typedef {Object} Todo
 * @property {string} id         Benzersiz kimlik
 * @property {string} text       Gorev metni
 * @property {boolean} done      Tamamlandi mi
 * @property {number} createdAt  Olusturulma zamani (ms)
 */

export const STORAGE_KEY = 'todos'

/** @returns {Todo} */
export function createTodo(text) {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    done: false,
    createdAt: Date.now(),
  }
}
