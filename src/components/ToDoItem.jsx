import { useState } from 'react'

function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const startEditing = () => {
    setEditText(todo.text)
    setIsEditing(true)
  }

  const saveEdit = () => {
    const trimmedText = editText.trim()
    if (!trimmedText) {
      setEditText(todo.text)
      setIsEditing(false)
      return
    }

    onEdit(todo.id, trimmedText)
    setIsEditing(false)
  }

  const handleEditKeyDown = (event) => {
    if (event.key === 'Enter') saveEdit()
    if (event.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className="check-button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? `Mark ${todo.text} as active` : `Complete ${todo.text}`}
      >
        {todo.completed ? '✓' : ''}
      </button>

      {isEditing ? (
        <input
          className="edit-input"
          value={editText}
          onChange={(event) => setEditText(event.target.value)}
          onKeyDown={handleEditKeyDown}
          onBlur={saveEdit}
          autoFocus
          maxLength={100}
          aria-label="Edit task"
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      <div className="item-actions">
        {isEditing ? (
          <button type="button" className="save-button" onClick={saveEdit} aria-label="Save task">
            Save
          </button>
        ) : (
          <button type="button" className="icon-button" onClick={startEditing} aria-label={`Edit ${todo.text}`}>
            ✎
          </button>
        )}
        <button
          type="button"
          className="icon-button delete-button"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete ${todo.text}`}
        >
          ×
        </button>
      </div>
    </li>
  )
}

export default ToDoItem
