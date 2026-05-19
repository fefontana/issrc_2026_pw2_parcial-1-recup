import './index.css'
import { useState } from 'react'
import pizzas from "./datos/pizzas.json";
import tamanos from "./datos/tamanos.json";

import CardPizza from "./componente/CardPizza";
import DetallePizza from "./componente/DetallePizza";
import ResumenPedido from "./componente/ResumenPedido";

function App() {

  const [pizzaElejida, setpizzaelejida] = useState(null);

  const [tamanoDeseado, setTamanoDeseado] = useState(null);

  let opcionesTamanos = [];
  if (pizzaElejida) {
    const resultado = tamanos.find(
      t => t.pizzaId === pizzaElejida.id
    );
    opcionesTamanos = resultado ? resultado.tamanos : [];
  }

  const calculoPrecioFinal = () => {

    if (!pizzaElejida || !tamanoDeseado) return 0;

    return (
      pizzaElejida.precioBase +
      (pizzaElejida.precioBase *
        tamanoDeseado.incremento) / 100
    );
  };

  return (
    <div className="container">

      <p>header logo de la pizzería y título "Armá tu Pedido"</p>

      <main>

        {!pizzaElejida && (
          <div className="grid-pizzas">

            {pizzas.map(pizza => (
              <CardPizza
                key={pizza.id}
                pizza={pizza}
                seleccionarPizza={setpizzaelejida}
              />
            ))}

          </div>
        )}

        {pizzaElejida && (
          <DetallePizza
            pizza={pizzaElejida}
            opciones={opcionesTamanos}
            seleccionarTamano={setTamanoDeseado}
          />
        )}

        {tamanoDeseado && (
          <ResumenPedido
            pizza={pizzaElejida}
            tamano={tamanoDeseado}
            total={calculoPrecioFinal()}
          />
        )}

      </main>

      <p>footer © 2026 Pizzería La Masa - Instituto Superior Santa Rosa de Calamuchita</p>

    </div>
  );
}

export default App
