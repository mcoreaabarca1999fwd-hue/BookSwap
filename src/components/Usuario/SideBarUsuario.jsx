import ChatIcon from '@mui/icons-material/Chat';
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
import { Link } from 'react-router-dom';
import SubirImagen from '../SubirLibro/SubirImagen';
import { useState } from 'react';
import '../../styles/Usuario/sidebar.css'
import { patchData } from '../../services/fetch';
import MainUsuario from './MainUsuario';

function SideBarUsuario({ img, nombre, correo, puntuacion }) {
    const [mostrarEdicion, setMostrarEdicion] = useState(false)
    const [infoUsuario] = useState(JSON.parse(localStorage.getItem('usuario')))
    const [nombreUsuario, setNombreUsuario] = useState(infoUsuario.nombreUsuario)
    const [apellidoUsuario, setApellidoUsuario] = useState(infoUsuario.apellidoUsuario)
    const [correoUsuario, setCorreoUsuario] = useState(infoUsuario.correoUsuario)
    const [claveUsuario, setClaveUsuario] = useState(infoUsuario.contrasñaUsuario)

    async function actualizarInfo(id) {
        const objUsuario = {
            fotoPerfil: localStorage.getItem('img'),
            nombreUsuario: nombreUsuario,
            apellidoUsuario: apellidoUsuario,
            correoUsuario: correoUsuario,
            claveUsuario: claveUsuario
        }
        await patchData("usuarios", objUsuario, id)
        setMostrarEdicion(false)

    }

    return (
        <div className='contenedorSidebarUsuario'>
            <div className='sidebarUsuario'>
                <div className='infoUsuario'>
                    <img src={img} alt="" />
                    <h3 className='nombreUs'>{nombre}</h3>
                    <h3 className='correo'>{correo}</h3>
                    <h3>{puntuacion || ''}</h3>
                    <p className='locacion'></p>
                </div>

                <div className='menuUsuario'>
                    <Link to={'/main'}>
                        <HomeIcon className='icono' />
                    </Link>
                    
                    <Link to={"/subirLibro"}>
                        <LibraryAddIcon className='icono' />
                    </Link>

                    <button className='ajustes' onClick={() => {
                        setMostrarEdicion(!mostrarEdicion)
                    }}>
                        <SettingsIcon className='icono' />
                    </button>
                    {mostrarEdicion && (
                        <div className='editUsuario'>
                            <h3>Edita tu usuario</h3>
                            <SubirImagen />
                            <input placeholder='Nombre usuario' value={nombreUsuario} onChange={(e) => setNombreUsuario(e.target.value)} />
                            <input placeholder='Apellido' value={apellidoUsuario} onChange={(e) => setApellidoUsuario(e.target.value)} />
                            <input placeholder='Correo' value={correoUsuario} onChange={(e) => setCorreoUsuario(e.target.value)} />
                            <input placeholder='Clave' type='password' value={claveUsuario} onChange={(e) => setClaveUsuario(e.target.value)} />

                            <button onClick={() => actualizarInfo(infoUsuario.id)}>Confirmar</button>
                        </div>
                    )}
                </div>
            </div>
                <div className='mainUsuarioCont'>
                    <MainUsuario/>
                    </div>
        </div>
    )
}

export default SideBarUsuario