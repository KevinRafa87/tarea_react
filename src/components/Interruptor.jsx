import { useState } from 'react';
 
export const Interruptor = () => {
  const [encendido, setEncendido] = useState(false);
 
  return (
    <div>
      <h1>Ejemplo 1: Interruptor de luz</h1>
      <p>La luz esta : {encendido ? 'encendido' : 'apagada'}</p>
      <button onClick={() => setEncendido((anterior)=> !anterior)} style={{ backgroundColor:'blue'}}>Cambiar</button>
    </div>
  );
};