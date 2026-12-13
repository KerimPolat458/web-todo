import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  const save = () => {
    if (draft.trim()) onUpdate(todo.id, draft.trim())
    else setDraft(todo.text)
    setEditing(false)
  }

  const cancel = () => {
    setDraft(todo.text)
    setEditing(false)
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 accent-indigo-600"
      />

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') cancel()
          }}
          className="flex-1 rounded border border-indigo-400 px-2 py-1 outline-none"
        />
      ) : (
        <span className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
          {todo.text}
        </span>
      )}

      {editing ? (
        <>
          <button onClick={save} className="text-sm font-medium text-green-600 hover:underline">
            Kaydet
          </button>
          <button onClick={cancel} className="text-sm text-slate-500 hover:underline">
            Vazgeç
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setEditing(true)} className="text-sm font-medium text-indigo-600 hover:underline">
            Düzenle
          </button>
          <button onClick={() => onDelete(todo.id)} className="text-sm font-medium text-red-600 hover:underline">
            Sil
          </button>
        </>
      )}
    </li>
  )
}
