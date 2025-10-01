import React from 'react'
import '../../styles/SideBar.css'
import ChatIcon from '@mui/icons-material/Chat';
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';
import SettingsIcon from '@mui/icons-material/Settings';
import { Link, useNavigate } from 'react-router-dom';

function SideBar() {
  const navigate = useNavigate()
  return (
    <div>
        <div>
            <aside className='sideBar'>
                <div className='user'> <img className='userImg' src="../src/img/leer.png" alt="" onClick={()=>navigate('/usuario')} /> </div> <br />
                <nav className='menu'>
                <Link to={'/'} >
                  <ChatIcon className='icono' titleAccess='CHAT'/>
                </Link>
                <Link to={"/subirLibro"}>
                  <LibraryAddIcon className='add' titleAccess='SUBA UN LIBRO, YA'/>
                </Link>
                <Link to={'/'}>
                 <SettingsIcon className='ajustes' titleAccess='Ajustes'/>
                </Link>
                </nav>
            </aside>
        </div>
    </div>
  )
}

export default SideBar