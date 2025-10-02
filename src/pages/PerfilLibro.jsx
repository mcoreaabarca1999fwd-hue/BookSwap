import React, { useState } from 'react'
import SideBar from '../components/Home/SideBar'
import Header from '../components/Home/Header'
import MainLibro from '../components/PerfilLibro/MainLibro'
import '../styles/PerfilLibro/PerfilLibro.css'


function PerfilLibro() {
  const [infoLibro, setInfoLibro] = useState(JSON.parse(localStorage.getItem('libro')) || [])
  return (
    <>
        <Header />
    <div className='contenedorPerfilLibro'>
      <div>
        <nav>
          <SideBar />
        </nav>
    </div>
      <div className='mainLibro'>
        <div className='imgLibro'>
          <img src={infoLibro.img} alt="" srcset="" width={200}/>
        </div>
        <div className='infoPerfilLibro'>
        <MainLibro
          key={infoLibro.id}
          titulo={infoLibro.tituloLibro}
          usuario={infoLibro.nombreUsuario}
          autor={infoLibro.autor}
          descripcion={infoLibro.descripcionLarga}
          fecha={infoLibro.fechaLanzamiento}
          genero={infoLibro.genero}
          
        /></div>
      </div>
    </div>
    </>
  )
}

export default PerfilLibro