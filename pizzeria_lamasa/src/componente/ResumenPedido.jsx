function ResumenPedido({
  pizza,
  tamano,
  total
}) {

  return (
    <div className="resumen">

      <h2>Resumen del Pedido</h2>

      <p>
        Pedido: Pizza {pizza.nombre}
      </p>

      <p>
        Tamaño: {tamano.nombre}
      </p>

      <h3>
        Total a pagar: ${total}
      </h3>

      <button>
        Confirmar Pedido
      </button>

    </div>
  );
}

export default ResumenPedido;