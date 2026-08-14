function Header() {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">PRODUCTIVITY</p>
        <h1>TaskFlow</h1>
        <p className="subtitle">
          Keep your day simple, focused, and organized.
        </p>
      </div>

      <div className="header-icon" aria-label="Task completed" role="img">
        ✓
      </div>
    </header>
  )
}

export default Header