import React from 'react'
import InputRegister from '../components/Register/InputRegister'
import LogoWithBooks from '../components/LogoWithBooks'
import '../styles/Register/register.css'


function Register() {
  return (
    <div>
      <div className='contenedorRegis'>
        <div className='contenedorRegisI'>
            <InputRegister/>
        </div>
        <div className='contenedorRegisD'>
          <LogoWithBooks/>
        </div>
      </div>
    </div>
  )
}

export default Register
