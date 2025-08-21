import { useState } from "react";

function RegistrarAlumno() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [edad, setEdad] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoAlerta, setTipoAlerta] = useState("success");

  const registrar = async () => {
    if (!nombre || !apellido || !edad) {
      setMensaje("Completa todos los campos.");
      setTipoAlerta("warning");
      return;
    }

    try {
      const respuesta = await fetch("http://localhost:3000/Alumnos/Registrar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          apellido,
          edad: parseInt(edad),
        }),
      });

      const data = await respuesta.json();

      if (data.correcto) {
        setTipoAlerta("success");
        setMensaje(data.mensaje);
        setNombre("");
        setApellido("");
        setEdad("");
      } else {
        setTipoAlerta("danger");
        setMensaje(data.mensaje || "Error al registrar.");
      }
    } catch (error) {
      setTipoAlerta("danger");
      setMensaje("Error de conexión o del servidor.");
      console.error(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Registrar Alumno</h2>

      {mensaje && (
        <div className={`alert alert-${tipoAlerta}`} role="alert">
          {mensaje}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          type="text"
          className="form-control"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Apellido</label>
        <input
          type="text"
          className="form-control"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Edad</label>
        <input
          type="number"
          className="form-control"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          min="1"
        />
      </div>

      <button type="button" className="btn btn-primary" onClick={registrar}>
        Registrar
      </button>
    </div>
  );
}

export default RegistrarAlumno;
