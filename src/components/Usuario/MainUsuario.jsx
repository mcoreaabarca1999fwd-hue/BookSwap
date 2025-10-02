import { useEffect, useState } from 'react'
import '../../styles/Usuario/main.css'
import { getData } from '../../services/fetch'
import ListaLibros from '../ListaLibros'


function MainUsuario() {
  const [librosFiltro,setLibrosFiltro] = useState([])

  async function filtrarLibros() {
     const peticionLibros = await getData("libros")
     const filtro = peticionLibros.filter((libro)=>libro.idUsuario === JSON.parse(localStorage.getItem('usuario')).id)
      setLibrosFiltro(filtro)
  }

  useEffect(()=>{
    filtrarLibros()
  })

  return (
    <div className='mainUsuario' >
        <ListaLibros libros={librosFiltro}/>
    </div>
  )
}

export default MainUsuario