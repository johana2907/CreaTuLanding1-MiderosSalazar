import React from 'react'
import logo from '../assets/logo.png'
import CartWidget from './CartWidget'

const NavBar = () => {
  return (
    <nav style={{
      backgroundColor: '#ffffff',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img src={logo} alt="Logo" style={{ height: '50px' }} />
        <h1 style={{
          marginLeft: '1rem',
          fontSize: '1.5rem',
          color: '#333',
          fontWeight: '600'
        }}>Pinturas Mideros</h1>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>Inicio</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>Catálogo</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>Contacto</a>
        <span style={{
          backgroundColor: '#f1c40f',
          padding: '0.5rem 1rem',
          borderRadius: '20px',
          fontWeight: 'bold',
          color: '#fff',
          cursor: 'pointer'
        }}>
          🛒
        </span>
      </div>
    </nav>
  )
}

export default NavBar




