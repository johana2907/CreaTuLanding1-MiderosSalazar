import React from 'react'
import NavBar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh'
    }}>
      <NavBar />
      <ItemListContainer greeting="¡Bienvenida a tu tienda de pinturas online!" />
    </div>
  )
}


export default App



