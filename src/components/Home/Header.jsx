import '../../styles/Header.css'
import { useNavigate } from 'react-router-dom';
import React from 'react'

function Header() {
  const navigate = useNavigate()
  return (
    <div className='header-pag'>
      <div className='filtros-pag'>
            <div className='buscador'>
            </div>
                <img className='logo' src="../src/img/logoCircular.png" alt="" />
            </div>
               <button className='BtnMV' onClick={() => navigate('/MisionYvision')}>Misión y Visión</button>
    </div>
  )
}

export default Header

