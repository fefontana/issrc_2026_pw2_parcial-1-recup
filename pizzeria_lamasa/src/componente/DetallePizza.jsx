function DetallePizza({
  pizza,
  opciones,
  seleccionarTamano
}) {

  return (
    <div className="detalle">

      <img src={pizza.imagen} alt={pizza.nombre} />
      <h1>{pizza.nombre}</h1>
      <p>{pizza.ingredientes}</p>
      <h2>Tamaño deseado</h2>

      <div className="tamanos">
        {opciones.map((opcion, index) => (

          <button
            key={index}
            onClick={() => seleccionarTamano(opcion)}
          >
            {opcion.nombre} - {opcion.masa}
            <br />
            +{opcion.incremento}%
          </button>

        ))}

      </div>
    </div>
  );
}

export default DetallePizza;