import { useEffect, useState } from 'react'
import TodoForm from '../components/TodoForm.jsx'
import TodoList from '../components/TodoList.jsx'
import { STORAGE_KEY, createTodo } from '../interfaces/todo.js'

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export default function Home() {
  const [todos, setTodos] = useState(loadTodos)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => setTodos((prev) => [createTodo(text), ...prev])
  const toggleTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const updateTodo = (id, text) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id))

  const doneCount = todos.filter((t) => t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-xl space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-800">Yapılacaklar</h1>
          <p className="text-sm text-slate-500">
            {todos.length} görev, {doneCount} tamamlandı
          </p>
        </header>

        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} />
      </div>
    </main>
  )
}
