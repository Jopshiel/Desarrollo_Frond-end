// rfce: atajo
import React from 'react';
import JuegosForm from '../components/JuegosForm';
import JuegosView from '../components/JuegosView';

import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import { useState } from 'react';

function JuegosContainer() {

  // Como utilizar useState:
  // la variable de la izquierda solamente puede ser accedida en modo lectura
  // la variable de la derecha me permite hacer cambios
  const [juegos, setJuegos] = useState([]); // Nunca utilizar el valor undifined
  
  const [alertaVisible, setAlertaVisible] = useState(false);

  const handleCreateJuego = (juego) => {
    console.log("Nuevo juego registrado:");

    // Esto es lo que se llama destructuracion de un arreglo, es una forma de crear un nuevo arreglo a partir de otro arreglo, en este caso se esta creando un nuevo arreglo a partir del arreglo juegos y se le esta agregando el nuevo juego al final del arreglo.
    setJuegos([...juegos, juego]);
    setAlertaVisible(true);
  };
  

  return (
    <>
      <div className='container' >
        <div className="row">
          <h1>Juegos</h1>
          <div className="col-4">
            {/* Esta es la seccion del formulario*/}
            <JuegosForm onCreateJuego={handleCreateJuego} />
            
          </div>
          
          <div className="col-8 " >
            <h3>Tabla de Juegos Registrados</h3>
            <JuegosView juegos={juegos} />
            
          </div>
          
        </div>
      </div>

      <Snackbar open={alertaVisible} anchorOrigin={{vertical:"bottom", horizontal:"center"}} autoHideDuration={1000} >
        <Alert
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          Juego registrado
        </Alert>
      </Snackbar>

    </>
  )
}

export default JuegosContainer
