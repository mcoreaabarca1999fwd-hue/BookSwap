import SideBar from "../components/Home/SideBar"
import Header from "../components/Home/Header"
import Main from "../components/Home/Main"
import { useEffect, useState } from "react"
import { getData } from "../services/fetch"
import ListaLibros from "../components/ListaLibros"
import '../styles/Home/Home.css'

const Home = () => {
  const [librosLista, setLibrosLista] = useState([]) // Los datos que se cargan

  useEffect(() => {
    async function traerLibros() {
      const peticion = await getData('libros')
      setLibrosLista(peticion)
    }
    traerLibros()
  }, [])

  return (
    <>
      <header className="header">
        <Header />
      </header>
      <div className='cont-general-home'>


        <div className="sidebar">
          <h2><SideBar /></h2>
        </div>

        <div className="mainContent">

          <main className="main">
            <ListaLibros libros={librosLista} />
          </main>
        </div>

        

      </div>
        
    </>
  )
}

export default Home