import React from 'react'

function CantidadPL() {
  return (
    <div className="cantidad-container">
      <div className="card">
        <h3>📚 Libros</h3>
        <p>{totalLibros}</p>
      </div>
      <div className="card">
        <h3>👥 Usuarios</h3>
        <p>{totalUsuarios}</p>
      </div>
    </div>
  )
}

export default CantidadPL