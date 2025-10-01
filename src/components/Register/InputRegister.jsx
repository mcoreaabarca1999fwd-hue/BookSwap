import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postData } from '../../services/fetch.js'
import '../../styles/Register/register.css'

function InputRegister() {
  const [nombreUsuario,setNombreUsuario] = useState('')
  const [apellidoUsuario,setApellidoUsuario] = useState('')
  const [correoUsuario,setCorreoUsuario] = useState ('')
  const [contraseñaUsuario,setContraseñaUsuario] = useState ('')
  const [provinciaUsuario,setProvinciaUsuario] = useState ('')
  const [cantonUsuario, setCantonUsuario] = useState ('')
  const [distritoUsuario,setDistritoUsuario] = useState ('')
  

  async function agregarUsuario() {
    if(nombreUsuario.trim() === ""){
      alert('ingrese los datos requeridos');
      return;
    }

    if(apellidoUsuario.trim() === ""){
      alert('ingrese los datos requeridos')
      return;
    }

    if(correoUsuario.trim() === ""){
      alert('ingrese los datos requeridos')
      return;
   }

   if(contraseñaUsuario.trim() === ""){
      alert('ingrese los datos requeridos')
      return;
   }

   const usuarioNuevo = {
    nombreUsuario, 
    apellidoUsuario, 
    correoUsuario,
    contraseñaUsuario,
    provinciaUsuario,
    cantonUsuario,
    distritoUsuario,
    tipoUsuario: "usuario"

   }

   const peticion = await postData ("usuarios", usuarioNuevo)
   setNombreUsuario('')
   setApellidoUsuario('')
   setCorreoUsuario('')
   setContraseñaUsuario('')
   setProvinciaUsuario('')
   setCantonUsuario('')
   setDistritoUsuario('')

}

 
  return (
  
    <div>
        <h1 className='txtCrearC'>Crea una cuenta</h1>
        <input type="text" className='inputRegis' value={nombreUsuario} placeholder='Nombre' onChange={(e)=> setNombreUsuario(e.target.value)} /><br />
        <input type="text" className='inputRegis' value={apellidoUsuario} placeholder='Apellido' onChange={(e)=>setApellidoUsuario(e.target.value)} /><br />
        <input type="text" className='inputRegis' value={correoUsuario} placeholder='E-mail' onChange={(e)=> setCorreoUsuario(e.target.value)} /><br />
        <input type="password" className='inputRegis' value={contraseñaUsuario} placeholder='Contraseña' onChange={(e)=> setContraseñaUsuario(e.target.value)} /><br />
        <p className='txtDirec'>Direccion</p>
        <select className='selectRegis' name="Provincia" id="">
            <option value="San Jose">San Jose</option>
        </select><br />
        <select className='selectRegis' name="canton" id="">
            <option value="Desamparados">Desamparados</option>
            </select><br />
        <select className='selectRegis' name="distrito" id="">
            <option value="San Miguel">San Miguel</option>
            </select><br />

            <button className='register' onClick={agregarUsuario}>Registrarse</button>

            <p className='YaTienesC'>Ya tienes una cuenta? <a className='ingresaAqui' href="/">Ingresa aquí</a></p>
    
    </div>
  )
}

export default InputRegister