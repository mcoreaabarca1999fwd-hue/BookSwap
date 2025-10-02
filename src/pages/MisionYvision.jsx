import React from 'react'
import MisionVision from '../components/MisionYvision/MisionVision'
import '../styles/MisionYvision/MisionVision.css'
import SideBar from '../components/Home/SideBar'
import Header from '../components/Home/Header'





function MisionYvision() {
  return (
    <div>
           <div className='headerMV'>
            <Header/>
           </div>
        <div className='contenedorMV'>
           
            <SideBar className='sidebarMV'/>
         <div className='textoMV'>
            <MisionVision/>
         </div>
        </div>
    </div>
  )
}

export default MisionYvision