import { useState } from "react";
import { Link } from "react-router-dom";

export const CreateContact = () => {
  const userName = "MrMartinezTabata";
  const apiEndpoint = "https://playground.4geeks.com/contact/agendas/MrMartinezTabata/contacts";
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      name: formData.nombre,
      phone: formData.telefono,
      email: formData.correo,
      address: formData.direccion
    };

    fetch(apiEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error al crear contacto: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log("Contacto creado:", data);
        alert("Contacto creado correctamente para " + userName + ".");
        setFormData({ nombre: "", telefono: "", correo: "", direccion: "" });
      })
      .catch((error) => {
        console.error(error);
        alert("No se pudo crear el contacto. Revisa la consola para más detalles.");
      });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-3">Crear nuevo contacto</h2>
              <form onSubmit={handleSubmit}>
                <div className="table-responsive">
                  <table className="table table-borderless align-middle">
                    <tbody>
                      <tr>
                        <th scope="row" style={{ width: "30%" }}>Nombre</th>
                        <td>
                          <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Nombre completo"
                            required
                          />
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Teléfono</th>
                        <td>
                          <input
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Número de teléfono"
                            required
                          />
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Correo</th>
                        <td>
                          <input
                            type="email"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Correo electrónico"
                            required
                          />
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Dirección</th>
                        <td>
                          <input
                            type="text"
                            name="direccion"
                            value={formData.direccion}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Dirección"
                            required
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-4">
                  <button type="submit" className="btn btn-primary">
                    Crear usuario
                  </button>
                  <Link to="/">
                    <button type="button" className="btn btn-secondary">
                      Volver a la lista de contactos
                    </button>
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
