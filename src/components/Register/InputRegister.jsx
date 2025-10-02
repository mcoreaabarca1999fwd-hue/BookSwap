import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postData } from '../../services/fetch.js'
import '../../styles/Register/register.css'

function InputRegister() {
  const [nombreUsuario,setNombreUsuario] = useState('')
  const [apellidoUsuario,setApellidoUsuario] = useState('')
  const [correoUsuario,setCorreoUsuario] = useState ('')
  const [contraseñaUsuario,setContraseñaUsuario] = useState ('')
  const [provinciaUsuario,setProvinciaUsuario] = useState ([])
  const [cantonUsuario, setCantonUsuario] = useState ([])
  const [distritoUsuario,setDistritoUsuario] = useState ([])
  const [provinciaId,setProvinciaId] = useState ('')
  const [cantonId,setCantonId] = useState ('')
  const [direccion,setDireccion] = useState ({
    provincia: '',
    canton: '',
    distrito: ''
  })
  useEffect(()=>{
    
    async function traerProvincias() {
      const peticion = await fetch (`https://ubicaciones.paginasweb.cr/provincias.json`)
      const data = await peticion.json()
      const provincias = Object.entries(data).map(([id, provincia]) => ({
        id: Number(id),
        nombre: provincia
      }))
      setProvinciaUsuario(provincias)
    }
    traerProvincias()
  }, [])

  useEffect(()=>{
    if(!provinciaId)return
    async function traerCantones() {
      const peticion = await fetch (`https://ubicaciones.paginasweb.cr/provincia/${provinciaId}/cantones.json`)
      const data = await peticion.json()
      const cantones = Object.entries(data).map(([id, canton]) => ({
        id: Number(id),
        nombre: canton
      }))
      setCantonUsuario(cantones)
      setDistritoUsuario([])
      setCantonId('')
      setDireccion(prev=>({...prev,canton:'',distrito:''}))
    }
    traerCantones()
  }, [provinciaId])

   useEffect(()=>{
    if(!provinciaId || !cantonId)return
    async function traerDistritos() {
      const peticion = await fetch (`https://ubicaciones.paginasweb.cr/provincia/${provinciaId}/canton/${cantonId}/distritos.json`)
      const data = await peticion.json()
      const distritos = Object.entries(data).map(([id, distrito]) => ({
        id: Number(id),
        nombre: distrito
      }))
      setDistritoUsuario(distritos)
      setDireccion(prev=>({...prev,distrito:''}))
    }
    traerDistritos()
  }, [provinciaId,cantonId])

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
    provincia: direccion.provincia,
    canton: direccion.canton,
    distrito: direccion.distrito,
    tipoUsuario: "usuario"

   }

   const peticion = await postData ("usuarios", usuarioNuevo)
   setNombreUsuario('')
   setApellidoUsuario('')
   setCorreoUsuario('')
   setContraseñaUsuario('')
   console.log(peticion)
   alert('Usuario creado con exito')
  console.log(direccion.provincia)
  console.log(direccion.canton)
  console.log(direccion.distrito)
  console.log(direccion)

}

 
  return (
  
    <div>
        <h1 className='txtCrearC'>Crea una cuenta</h1>
        <input type="text" className='inputRegis' value={nombreUsuario} placeholder='Nombre' onChange={(e)=> setNombreUsuario(e.target.value)} /><br />
        <input type="text" className='inputRegis' value={apellidoUsuario} placeholder='Apellido' onChange={(e)=>setApellidoUsuario(e.target.value)} /><br />
        <input type="text" className='inputRegis' value={correoUsuario} placeholder='E-mail' onChange={(e)=> setCorreoUsuario(e.target.value)} /><br />
        <input type="password" className='inputRegis' value={contraseñaUsuario} placeholder='Contraseña' onChange={(e)=> setContraseñaUsuario(e.target.value)} /><br />
        <p className='txtDirec'>Dirección</p>
        <select className='selectRegis' name="Provincia" id="" onChange={(e)=>{
          const id=e.target.value
          setProvinciaId(id)
          const nombre=provinciaUsuario.find(p=>p.id==Number(id))?.nombre || 'sin provincia'
          setDireccion(prev=>({...prev,provincia:nombre,canton:'',distrito:''}))
        }}> 
          <option value="">Selecionar Provincia</option>
          {provinciaUsuario.map((p)=>(
            <option value={p.id}>{p.nombre}</option>
          ))}
        </select><br />
        <select className='selectRegis' name="canton" id="" onChange={(e)=>{
          const id=e.target.value
          setCantonId(id)
          const nombre=cantonUsuario.find(c=>c.id==Number(id))?.nombre || 'sin canton'
          setDireccion(prev=>({...prev,canton:nombre,distrito:''}))
        }}>
          <option value="">Selecionar Cantón</option>
            {cantonUsuario.map((p)=>(
              <option value={p.id}>{p.nombre}</option>
            ))}
            </select><br />
        <select className='selectRegis' name="distrito" id="" onChange={(e)=>{
          const id=e.target.value
          const nombre=distritoUsuario.find(d=>d.id==Number(id))?.nombre || 'sin distrito'
          setDireccion(prev=>({...prev,distrito:nombre}))}
          
          }>
            <option value="">Selecionar Distrito</option>
            {distritoUsuario.map((p)=>(
              <option value={p.id}>{p.nombre}</option>
            ))}
            </select><br />

            <button type='button' className='register' onClick={agregarUsuario}>Registrarse</button>

            <p className='YaTienesC'>Ya tienes una cuenta? <a className='ingresaAqui' href="/">Ingresa aquí</a></p>
    
    </div>
  )
}

export default InputRegister