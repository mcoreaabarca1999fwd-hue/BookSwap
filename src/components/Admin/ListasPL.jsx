import React from 'react'

function ListasPL() {
  return (
    <div className="listas-container">
      <div className="tabla">
        <h2>📖 Lista de Libros</h2>
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Género</th>
            </tr>
          </thead>
          <tbody>
            {libros.map((libro, index) => (
              <tr key={index}>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>{libro.genero}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="tabla">
        <h2>👤 Lista de Usuarios</h2>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((user, index) => (
              <tr key={index}>
                <td>{user.nombre}</td>
                <td>{user.correo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListasPL