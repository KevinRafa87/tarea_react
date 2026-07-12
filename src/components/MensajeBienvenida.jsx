import { useState, useEffect } from 'react';
 
export const MensajeBienvenida = () => {
  const [mensaje, setMensaje] = useState('Cargando...');
 
  useEffect(() => {
    console.log('useEffect se ejecuto al montar el componente');

    setMensaje('Bienvenido al sistema')
  }, []);
 
  return (
    <div>
        <h1>{mensaje}</h1>
      
    </div>
  );
};