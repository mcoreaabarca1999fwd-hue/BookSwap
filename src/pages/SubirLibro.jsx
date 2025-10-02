import FormularioLibro from '../components/SubirLibro/FormularioLibro'
import '../styles/SubirLibro/subirLibro.css'
import SideBar from '../components/Home/SideBar'
import Header from '../components/Home/Header'



const SubirLibro = () => {
  document.body.title = 'Agrega un libro'
  return (
    <>
    <Header/>
    <div className='cont-subirLibro'>
      <div>
        <SideBar />
      </div>

      <div>
        <FormularioLibro />
      </div>

    </div>
    
    </>
  )
}

export default SubirLibro