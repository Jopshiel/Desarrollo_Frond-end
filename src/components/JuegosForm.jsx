// rfce
// Ctrl + space: importante estas teclas de acceso rapido

import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  TextField,
  Button,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useState } from "react";

function JuegosForm( {onCreateJuego = ()=>{}}) {
  const companias = [
    { label: "Sony", value: "sony" },
    { label: "Microsoft", value: "microsoft" },
    { label: "Nintendo", value: "nintendo" },
    { label: "Ubisoft", value: "ubisoft" },
  ];

  //useStateSnippet: el profe utiliza este snippet para crear un estado, el primer parametro es el valor inicial del estado y el segundo parametro es la funcion que se utiliza para actualizar el estado
  //useStateSn: la forma abreviada para que ocurra el autocompletar.

  const [nombre, setNombre] = useState(""); // dato tipo texto
  const [descripcion, setDescripcion] = useState("");
  const [compania, setCompania] = useState(companias[0].value); // dato tipo arreglo
  const [plataforma, setPlataforma] = useState("");
  const [anio, setAnio] = useState(null);
  const [tieneFisico, setTieneFisico] = useState(false); // dato tipo booleano

  const limpiarFormulario = () =>{
    setNombre("");
    setDescripcion("");
    setCompania(companias[0].value);
    setPlataforma("");
    setAnio(null)
    setTieneFisico(false)
  } 


  const handleClick = () =>{
    // 1. Crear objeto con los datos del formulario
    const juego = {};

    juego.nombre = nombre;
    juego.descripcion= descripcion;
    juego.compania = compania;
    juego.plataforma = plataforma;
    juego.anio = anio;
    juego.tieneFisico = tieneFisico;
    // 2. "Avisar" al contenedor que hay un nuevo juego registrado 
    onCreateJuego(juego);
    limpiarFormulario();
  }

  return (
    // Card es un contenedor que se utiliza para mostrar contenido relacionado, como información de un producto o una tarjeta de perfil.
    <Card raised>
      {/* CardHeader es el encabezado del card, se le puede pasar un titulo y un subtitulo */}
      {/*  */}
      <CardHeader title="Registrar Juegos">
        {" "}
        {/*  'title' es el titulo del card*/}
      </CardHeader>

      {/* CardContent es el contenido del card, se le puede pasar cualquier contenido que se desee mostrar */}
      <CardContent>
        <div className="mt-3">
          {" "}
          {/* 'mt-3' es una clase de bootstrap que agrega un margen superior de 3 unidades, se puede cambiar el numero para aumentar o disminuir el margen */}
          <TextField
            fullWidth
            id="nombre-juego"
            label="Nombre del juego"
            variant="outlined"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}></TextField>{" "}
          {/* TextField es un campo de texto que se utiliza para ingresar información, se le puede pasar un label, un id y un variant */}
        </div>
        <div className="mt-3">
          <TextField
            multiline
            label="Descripcion del juego"
            fullWidth
            id="descripcion-juego"
            variant="outlined"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}></TextField>{" "}
          {/* 'multiline' hace que el campo de texto sea multilinea, se puede pasar un numero de lineas con 'rows', si no se pasa un numero de lineas, el campo de texto se ajusta al contenido */}
        </div>
        <div className="mt-3">
          <Select
            fullWidth
            id="compania-juego"
            label="Compania"
            value={compania}
            onChange={(e) => setCompania(e.target.value)}>
            {/* Con el MenuItem se pueden agregar opciones al Select, sin embargo el profe obligo a utilizar otra alternativa
            EJ:
            <MenuItem value="sony">Sony</MenuItem> 
            */}
            {companias.map((c) => {
              return <MenuItem value={c.value}> {c.label}</MenuItem>;
            })}
          </Select>
        </div>
        <div className="mt-3">
          <TextField
            fullWidth
            id="plataforma-juego"
            label="Plataforma"
            value={plataforma} // value es el valor del campo de texto
            onChange={(e) => setPlataforma(e.target.value)}></TextField>{" "}
          {/* onChange es el evento que cambia el valor del campo de texto */}
        </div>

        <div className="mt-3">
          <DatePicker
            openTo="year"
            views={["year"]}
            id="ano-juego"
            label="Año lanzamiento"
            value={anio}
            onChange={(v) => setAnio(v)}
          />{" "}
          {/* DatePicker es un componente que se utiliza para seleccionar una fecha, se le puede pasar un label y un id */}
        </div>
        <div className="mt-4">
          <FormControlLabel
            label="Tiene formato fisico?"
            control={
              <Switch
                color="primary"
                checked={tieneFisico}
                onChange={(e) => setTieneFisico(e.target.checked)}
              />
            }>
            Fecha de lanzamiento
          </FormControlLabel>{" "}
          {/* FormControlLabel es un componente que se utiliza para agregar una etiqueta a un componente, se le puede pasar un label */}
        </div>
      </CardContent>

      {/* CardActions es el contenedor para acciones del card, como botones */}
      <CardActions>
        <Button fullWidth variant="contained" color="primary"
          onClick={handleClick}
          >
          {" "}
          Registrar{" "}
        </Button>{" "}
        {/* Button es un boton que se utiliza para realizar acciones, se le puede pasar un texto y un color  */}
        {/* 
         -'fullWidth' hace que el boton ocupe todo el ancho del contenedor, 'variant' es el estilo del boton, 'color' es el color del boton
         - Se le puede pasar un evento onClick para manejar la acción del boton
         -'variant' puede ser 'text', 'outlined' o 'contained', 'color' puede ser 'primary', 'secondary', 'error', 'info', 'success' o 'warning' */}
      </CardActions>
    </Card>
  );
}

export default JuegosForm;
