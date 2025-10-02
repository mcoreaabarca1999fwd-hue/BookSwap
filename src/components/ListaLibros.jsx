import { useNavigate } from "react-router-dom"
import TarjetaLibro from "./TarjetaLibro"
import '../styles/TarjetaLibro/listaLibros.css'

const ListaLibros = ({libros}) => {
  const navigate = useNavigate()
  return (
    <div className="lista-libros-home">
        {libros.map((libro)=>{
            return(
                <TarjetaLibro
                  irPagina={()=>{
                    navigate('/perfilLibro')
                    localStorage.setItem('libro',JSON.stringify(libro))
                  }}
                    key={libro.id}
                    img={libro.img}
                    autor={libro.autor}
                    descripcion={libro.descripcionCorta}
                    genero={libro.genero}
                    titulo={libro.tituloLibro}
                    fechaLanzamiento={libro.fechaLanzamiento}
                />
            )
        })}
    </div>
  )
}

export default ListaLibros