import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const UpdateContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const { id } = useParams();
  const navigate = useNavigate();
  const userName = "MrMartinezTabata";
  const apiBase = `https://playground.4geeks.com/contact/agendas/${userName}/contacts`;
 
  const [formData, setFormData] = useState({
    nombre: store.contactList.find(c => c.id === parseInt(id))?.name || "",
    telefono: store.contactList.find(c => c.id === parseInt(id))?.phone || "",
    correo: store.contactList.find(c => c.id === parseInt(id))?.email || "",
    direccion: store.contactList.find(c => c.id === parseInt(id))?.address || ""
  });

  const [loading, setLoading] = useState(!true);
  const [saving, setSaving] = useState(false);

  const handleChange = ({ target: { name, value } }) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    const payload = {
      name: formData.nombre,
      phone: formData.telefono,
      email: formData.correo,
      address: formData.direccion
    };

    try {
      const response = await fetch(`${apiBase}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Error al actualizar contacto: ${response.status}`);
      }

      await response.json();
      alert("Contacto actualizado correctamente.");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar el contacto. Revisa la consola.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-3">Editar contacto</h2>

              {loading ? (
                <p className="text-center">Cargando contacto...</p>
              ) : (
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
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      {saving ? "Guardando..." : "Guardar cambios"}
                    </button>
                    <Link to="/">
                      <button type="button" className="btn btn-secondary">
                        Volver a la lista de contactos
                      </button>
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
