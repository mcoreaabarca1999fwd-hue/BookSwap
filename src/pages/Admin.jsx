import React from 'react'
import CantidadPL from '../components/Admin/CantidadPL';
import ListasPL from '../components/Admin/ListasPL'
import SideBarAdmin from '../components/Admin/SideBarAdmin';

function Admin() {const [libros, setLibros] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    // Simulación de datos (puedes reemplazar con fetch a tu API)
    setLibros([
      { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", genero: "Realismo mágico" },
      { titulo: "Don Quijote", autor: "Miguel de Cervantes", genero: "Novela" }
    ]);

    setUsuarios([
      { nombre: "Ana Pérez", correo: "ana@example.com" },
      { nombre: "Luis Gómez", correo: "luis@example.com" }
    ]);
  }, []);
  return (
    <div className="admin-container">
      <SideBarAdmin />
      <main className="main-admin">
        <h1>Panel Administrativo</h1>
        <CantidadPL totalLibros={libros.length} totalUsuarios={usuarios.length} />
        <ListasPL libros={libros} usuarios={usuarios} />
      </main>
    </div>
  )
}

export default Admin