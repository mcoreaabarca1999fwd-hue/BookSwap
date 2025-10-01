import React from 'react'
import InputLogin from '../components/Login/InputLogin'
import LogoWithBooks from '../components/LogoWithBooks'
import '../styles/Login/login.css'

function Login() {
  return (
    <div>
         <div className='contenedorLogin'>
            <div className='columnaI'>
            <InputLogin/>
            </div>
            <div className='columnaD'>
               <LogoWithBooks/>
            </div>
        </div>
    </div>
  )
}

export default Login