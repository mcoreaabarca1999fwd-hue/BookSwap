import Header from '../components/Home/Header'
import SideBarUsuario from '../components/Usuario/SideBarUsuario'
import MainUsuario from '../components/Usuario/MainUsuario'
import { useState } from 'react'

function PerfilUsuario() {
  const [infoPerfil, setInfoPerfil] = useState(JSON.parse(localStorage.getItem('usuario') || []))
  return (
    <div>
      <header className='headerUs'>
        <Header />
      </header>
      <nav className='menuUs'>
        <SideBarUsuario img={localStorage.getItem("img")}  nombre={infoPerfil.nombreUsuario + ' ' + infoPerfil.apellidoUsuario} correo={infoPerfil.correoUsuario} puntuacion={infoPerfil.puntuacion} />
      </nav>
      <main className='mainUs'>
        <MainUsuario />
      </main>
    </div>
  )
}

export default PerfilUsuario