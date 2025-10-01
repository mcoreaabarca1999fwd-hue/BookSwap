import '../../src/styles/TarjetaLibro/tarjetaLibro.css'

function TarjetaLibro({img,titulo,descripcion,autor,fechaLanzamiento,genero,irPagina}) {
  return (
    <div onClick={irPagina}>
       <div className='contenedorLibro'> 
        <img src={img} className='fotoLibro' alt="" width={100}/>
        <h1 className='tituloLibro'>{titulo}</h1>
        <p className='descripcionCorta'>{descripcion}</p>
        <p className='autor'>{autor}</p> 
        <p className='año'>{fechaLanzamiento}</p>
        <p className='genero'>{genero}</p>
       </div>
    </div>
  )
}

export default TarjetaLibro