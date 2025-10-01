import React, { useState } from 'react'
import { getData } from '../../services/fetch.js'
import { useNavigate } from 'react-router-dom'


function InputLogin() {
  const [email,setEmail] = useState ('')
  const [password,setPassword] = useState ('')
  const [usuarios,setUsuarios] = useState([])
  const navigate = useNavigate()
  
  async function validaUsuario() {
      const usuariosGuardados = await getData('usuarios')
      setUsuarios(usuariosGuardados)
      const validarInicioUsuario = usuariosGuardados.find((usuario)=>usuario.correoUsuario == email && usuario.contraseñaUsuario == password && usuario.tipoUsuario == 'usuario')
      const validarInicioAdmin = usuariosGuardados.find((usuario)=>usuario.correoUsuario == email && usuario.contraseñaUsuario == password && usuario.tipoUsuario == 'admin')
      console.log(usuarios);
      
      if (validarInicioUsuario) {
        alert ('usuario ingresado con exito')
        localStorage.setItem('usuario',JSON.stringify(validarInicioUsuario))
        navigate('/main')
        return
      }

      if (validarInicioAdmin) {
        alert('usuario de administrador ingresado con exito')
        return
      }
      alert('NO EXISTE')
      console.log(email);
      console.log(password);
      
  }

  return (
    <div>
      
      <div>  
        <h1 className='bienvenidapag'>¡Hola de nuevo!</h1>
        <input type="text" placeholder='E-mail' className='loginInput' onChange={(e)=>setEmail(e.target.value)} /><br />
        <input type="password" placeholder='Contraseña' className='loginInput' onChange={(e)=>setPassword(e.target.value)}/><br />
        <button className='ingresar' onClick={validaUsuario}>Ingresar</button>
        <p className='notMemberp'>¿No eres miembro? <a href="/register" className='notMember'>Regístrate aquí</a></p>
      </div>
      
    </div>
  )
}

export default InputLogin