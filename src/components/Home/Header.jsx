import '../../styles/Header.css'

import React from 'react'

function Header() {
  return (
    <div className='header'>
      <div className='filtros'>
               <h2>Locación</h2>
            </div>
            <div className='buscador'>
                <img className='logo' src="../src/img/logoCircular.png" alt="" />
                <input className='barraBuscadora' type="text"  placeholder='Busca un libro' />
            </div>
    </div>
  )
}

export default Header

