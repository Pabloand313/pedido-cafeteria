function TarjetaCafe({ cantidad }) {
  const precio = 2500
  const total = precio * cantidad

  return (
    <div className="tarjeta-container">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpjpZgwT6Y8LxHK5cnGshQL018n1_Hn-LkimCZrrX64g&s=10" width={250} alt="Cappuccino" />
      <h2>Capuchino</h2>
      <div className="tarjeta-datos">
        <p>Precio: ${precio}</p>
        <p>Cantidad: {cantidad}</p>
        <p><strong>Total a pagar: ${total}</strong></p>
      </div>
    </div>
  )
}

export default TarjetaCafe