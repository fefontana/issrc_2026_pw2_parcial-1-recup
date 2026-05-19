function CardPizza({ pizza, seleccionarPizza }) {

  return (
    <div className="card">

      <img src={pizza.imagen} alt={pizza.nombre} />
      <h2>{pizza.nombre}</h2>
      <p>{pizza.ingredientes}</p>
      <h3>${pizza.precioBase}</h3>
      <button onClick={() => seleccionarPizza(pizza)}>
        Elijo ésta!
      </button>

    </div>
  );
}

export default CardPizza;