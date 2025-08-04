import React from 'react'

function CartWidget() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <img 
        src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" 
        alt="Carrito" 
        style={{ width: '24px' }} 
      />
      <span>3</span> {/* Aquí podrías poner el número de productos */}
    </div>
  )
}

export default CartWidget


