import React from 'react'
import '../../styles/SideBar.css'
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import { Link, useNavigate } from 'react-router-dom';

function SideBar() {
  const navigate = useNavigate()
  return (
    <div>
      <div className='sideBar-home'>
        <div className='user'> <img className='userImg' src={JSON.parse(localStorage.getItem('usuario')).fotoPerfil} alt="" onClick={() => navigate('/usuario')} /> </div> <br />
          <nav className='menu-home'>
            <Link to={'/main'} >
              <HomeRoundedIcon className='icono' titleAccess='Home' />
            </Link>
            <Link to={"/subirLibro"}>
              <LibraryAddIcon className='icono' titleAccess='Agrega un libro' />
            </Link>
            <Link to={'/'}>
              <LoginRoundedIcon className='icono' titleAccess='Salir' />
            </Link>
          </nav>
        </div>
    </div>
  )
}

export default SideBar