import SideBar from "../components/Home/SideBar"
import Header from "../components/Home/Header"
import Footer from "../components/Home/Footer"
import Main from "../components/Home/Main"
import { useEffect, useState } from "react"
import { getData } from "../services/fetch"
import ListaLibros from "../components/ListaLibros"
import '../styles/Home/Home.css'

const Home = () => {
  const [librosLista,setLibrosLista] = useState([]) // Los datos que se cargan

  useEffect(()=>{
     async function traerLibros() {
       const peticion = await getData('libros')
       setLibrosLista(peticion)
     }
     traerLibros()
  },[])

  return (
    <div className='cont-general'>

      <header className="header">
             <Header/>
          </header>

      <div className="sidebar">
          <h2><SideBar/></h2>
      </div>
      
      <div className="mainContent">
       
          <main className="main">
              <ListaLibros libros={librosLista}/>
              {/* 
                ListaLibros -> Es el componente
                libros -> Es la prop del componente
              */}
             <Main/>
          </main>
      </div>
        <div className="footerMain">
            <Footer/>
        </div>

    </div>
  )
}

export default Home