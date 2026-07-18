import { useState } from "react";

export const CamporTexto =() =>{
    const [texto,setTexto] = useState('');
    return(
        <div>
            <h1>Componente CampoTexto</h1>
            <input  type="texto" value={texto} 
            onChange={(e) => setTexto(e.target.value)}
            placeholder='Escribe algo ..'
            />
         <p>Caracteres eescritos : {texto.length}</p>
         <p>Lo que escribiste:</p>
          <button onClick={() => setTexto('')}>Limpiar</button>
        </div>
       
    )
}