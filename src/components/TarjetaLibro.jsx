import '../../src/styles/TarjetaLibro/tarjetaLibro.css'

function TarjetaLibro({img,titulo,descripcion,autor,fechaLanzamiento,genero,irPagina}) {
  return (
       <div className='contenedorLibro' onClick={irPagina}> 
        <img src={img} className='fotoLibro' alt="" width={100}/><br />
        <h1 className='tituloLibroPeque'>{titulo}</h1><br />
        <p className='descripcionCorta'>{descripcion}</p><br />
        <p className='autorLibroPeque'>{autor}</p> <br />
        <p className='fechaLibroPeque'>{fechaLanzamiento}</p><br />
        <p className='generoLibroPeque'>{genero}</p>
       </div>
  )
}

export default TarjetaLibro