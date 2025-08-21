/*
1. Usamos la misma estructura de metodo GET
2. Adecuamos los nombres de variables
3. Modificar el HTML

*/

import { useParams } from "react-router-dom"
import { useEffect } from "react"
import { useState } from "react"

function NotasIndividuales(){

const [listaNotasAlumno,setListaNotasAlumno] = useState([]);
    const {IdAlumno} = useParams()

  useEffect(()=>{

    fetch('http://127.0.0.1:3000/Alumnos/Notas/ReporteIndividual/' + IdAlumno) 
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al obtener reporte');
        }
        return res.json();
      })
      .then((data) => {
        setListaNotasAlumno(data);
      })
      .catch((err) => {
        
      });
  },[])


    return(
    <>
        <table className='table'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Nota</th>
                </tr>
            </thead>
            <tbody>
                {
                listaNotasAlumno.map((fila)=>(
                    <tr>
                        <td>{fila.Id}</td>
                        <td>{fila.Nombre}</td>
                        <td>{fila.Apellido}</td>
                        <td>{fila.Calificacion}</td>
                    </tr>
                ))
                }

            </tbody>
        </table>
    </>
    )
}

export default NotasIndividuales