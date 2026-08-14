import { useMemo, useState } from 'react'
import Header from './components/Header'
import ToDoList from './components/ToDoList'

const initialTodos = [
  {
    id: 1,
    text: 'Learn React components',
    completed: true,
  },
  {
    id: 2,
    text: 'Build the To-Do application',
    completed: false,
  },
]

function App() {
  // Todo state is maintained in the App component
  const [todos, setTodos] = useState(initialTodos)
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('all')

  const addTodo = (event) => {
    event.preventDefault()

    const trimmedTodo = newTodo.trim()
    if (!trimmedTodo) return

    const todo = {
      id: Date.now(),
      text: trimmedTodo,
      completed: false,
    }

    setTodos((currentTodos) => [todo, ...currentTodos])
    setNewTodo('')
  }

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  const editTodo = (id, updatedText) => {
    const trimmedText = updatedText.trim()
    if (!trimmedText) return

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo,
      ),
    )
  }

  const filteredTodos = useMemo(() => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed)
    }

    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed)
    }

    return todos
  }, [filter, todos])

  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = todos.length - completedCount

  return (
    <main className="app-shell">
      <section className="todo-card">
        <Header />

        <form className="add-form" onSubmit={addTodo}>
          <input
            type="text"
            value={newTodo}
            onChange={(event) => setNewTodo(event.target.value)}
            placeholder="What needs to be done?"
            aria-label="New to-do"
            maxLength={100}
          />
          <button type="submit">Add Task</button>
        </form>

        <div className="toolbar">
          <div className="filter-buttons" aria-label="Filter tasks">
            <button
              type="button"
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={filter === 'active' ? 'active' : ''}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              type="button"
              className={filter === 'completed' ? 'active' : ''}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>

          <p className="task-count">
            {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
          </p>
        </div>

        <ToDoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="card-footer">
          <span>{todos.length} total</span>
          <span>{completedCount} completed</span>
        </footer>
      </section>
    </main>
  )
}

export default App
