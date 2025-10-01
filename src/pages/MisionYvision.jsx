import React from 'react'
import MisionVision from '../components/MisionYvision/MisionVision'
import '../styles/MisionYvision/MisionVision.css'
import SideBar from '../components/Home/SideBar'
import Header from '../components/Home/Header'
import Footer from '../components/Home/Footer'




function MisionYvision() {
  return (
    <div>
        <div className='contenedorMV'>
        <div className='sidebar'>
            <SideBar/>
        </div>
        <div className='header'>
            <Header/>
        </div>
        <div className='main'>
            <MisionVision/>
        </div>
        <div className='footer'>
            <Footer/>
        </div>
        </div>
    </div>
  )
}

export default MisionYvision