/* Imports */
import { useState, useEffect } from 'react'

/* Function Principal */

function ReporteNotas() {

  /* Programación */
  const [listaNotas, setListaNotas] = useState([])

  useEffect(()=>{

    /* Estructura para consumir metodo GET
    ---> 1. ENDPOINT (Ruta del API / método)
    ---> 2. Estructura de datos (Pide / Devuelve)
    */

    fetch('http://127.0.0.1:3000/Alumnos/Notas/Reporte') 
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al obtener reporte');
        }
        return res.json();
      })
      .then((data) => {
        setListaNotas(data);
      })
      .catch((err) => {
        
      });
  },[])



  /* HTML / Integración con la programación */
  return (
    <>
        <table className='table'>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Promedio</th>
                </tr>
            </thead>
            <tbody>
                {
                listaNotas.map((fila)=>(
                    <tr>
                        <td>{fila.Nombre}</td>
                        <td>{fila.Apellido}</td>
                        <td>{fila.Promedio}</td>
                    </tr>
                ))
                }

            </tbody>
        </table>
    </>
  )
}

/* Exportar nuestro módulo (Function Principal - Mismo Nombre) */
export default ReporteNotas
