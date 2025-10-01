import React from 'react'
import FormularioLibro from '../components/SubirLibro/FormularioLibro'
import LogoWithBooks from '../components/LogoWithBooks'



const SubirLibro = () => {
    document.body.title = 'Agrega un libro'
  return (
    <div>
        <div>
          SubirLibro
        <FormularioLibro/>
        </div>

    </div>
  )
}

export default SubirLibro