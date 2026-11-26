import React from 'react';

import {TableContainer, Table, TableHead, TableRow, TableCell, Paper, Card, CardHeader, CardContent, TableBody, Alert  } from "@mui/material";


function JuegosView({juegos = []}) {

    if(!juegos?.length){
        return <Alert severity="info">Debes ingresar almenos un juego.</Alert>
    }

  return (
    
    <TableContainer component={Paper}>
        <Table>

            <TableHead>
                <TableRow>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Descripcion</TableCell>
                    <TableCell>Compania</TableCell>
                    <TableCell>Plataforma</TableCell>
                    <TableCell>Año de lanzamiento</TableCell>
                    <TableCell>Formato</TableCell>
                </TableRow>
            </TableHead>
                {juegos.map((j)=>

                <TableRow key={j.nombre}>
                    <TableCell>{j.nombre}</TableCell>
                    <TableCell>{j.descripcion}</TableCell>
                    <TableCell>{j.compania}</TableCell>
                    <TableCell>{j.plataforma}</TableCell>
                    <TableCell>{j.anio.year()}</TableCell>
                    <TableCell>{j.tieneFisico? "Sí":"No"}</TableCell>
                </TableRow>
                ) 
                }
            <TableBody>
            </TableBody>
        </Table>
    </TableContainer>
 
  )
}

export default JuegosView