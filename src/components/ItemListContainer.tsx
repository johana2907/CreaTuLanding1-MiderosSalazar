import React from 'react'

interface Props {
  greeting: string
}

const ItemListContainer = ({ greeting }: Props) => {
  return (
    <section style={{
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h2 style={{
        fontSize: '2rem',
        color: '#555',
        fontWeight: '500',
        maxWidth: '80%',
        textAlign: 'center'
      }}>
        {greeting}
      </h2>
    </section>
  )
}

export default ItemListContainer


