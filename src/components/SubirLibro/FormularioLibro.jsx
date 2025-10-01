import React, { useState } from 'react'
import SubirImagen from './SubirImagen'
import { postData } from '../../services/fetch'
import '../../styles/SubirLibro/subirLibro.css'
const FormularioLibro = () => {
    const [tituloLibro,setTituloLibro] = useState("")
    const [descripcionCorta,setDescripcionCorta] = useState("")
    const [descripcionLarga,setDescripcionLarga] = useState("")
    const [genero,setGenero] = useState("")
    const [autor,setAutor] = useState("")
    const [fechaLanzamiento,setFechaLanzamiento] = useState("")

    async function agregarLibro() {
        const objLibro = {
            img: localStorage.getItem('img'),
            tituloLibro: tituloLibro,
            descripcionCorta,descripcionCorta,
            descripcionLarga,descripcionLarga,
            genero:genero,
            autor:autor,
            fechaLanzamiento:fechaLanzamiento,
            nombreUsuario: JSON.parse(localStorage.getItem("usuario")).nombreUsuario,
            idUsuario: JSON.parse(localStorage.getItem("usuario")).id
        }
        await postData('libros',objLibro)
    }

  return (
    <div>
        <div className='contenedorForm'>
        <SubirImagen/>
        <input type="text" className='titulo' placeholder='Titulo'    onChange={(e)=>setTituloLibro(e.target.value)}/>
        <input type="text" className='descripcionCorta' placeholder='Descripcion Corta' max={50}   onChange={(e)=>setDescripcionCorta(e.target.value)} />
        <input type="text" className='descripcionLarga' placeholder='Descripcion Larga'  onChange={(e)=>setDescripcionLarga(e.target.value)}/>
        <input type="text" className='genero' placeholder='Género'  onChange={(e)=>setGenero(e.target.value)}/>
        <input type="text" className='autor' placeholder='Autor'  onChange={(e)=>setAutor(e.target.value)}/>
        <input type="date" className='fechalanzamiento' placeholder='Fecha lanzamiento' onChange={(e)=>setFechaLanzamiento(e.target.value)} />
        <button className='agregarLibro' onClick={agregarLibro}>Agregar libro</button>
        </div>
    </div>
  )
}

export default FormularioLibro