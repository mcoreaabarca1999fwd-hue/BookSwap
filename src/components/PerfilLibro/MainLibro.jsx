import '../../styles/PerfilLibro/MainLibro.css'
function MainLibro({img,titulo,descripcion,fecha,autor,genero,usuario}) {
  return (
    <div>
        <div className='libro'>
            <img className='libroImg' src={img} alt="" width={100} />

          <div className='infoLibro'>
            <h1 className='tituloLibro'>{titulo}</h1> <br />
            <p className='descripcionLarga'>{descripcion}</p> <br />
            <p className='fechaLanzamiento'>{fecha}</p><br />
            <p className='autor'>{autor}</p><br />
            <p className='genero'>{genero}</p><br />
            <span className='nombreUsuarioLi'>{usuario}</span>
          </div>
        </div>
    </div>
  )
}

export default MainLibro