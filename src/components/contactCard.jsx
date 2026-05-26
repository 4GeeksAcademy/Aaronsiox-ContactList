import { Link } from "react-router-dom";

const ContactCard = ({ id, name, phone, email, address }) => {
    const deleteContact = async () => {
        if (!confirm('¿Eliminar este contacto?')) return;
        const url = `https://playground.4geeks.com/contact/agendas/MrMartinezTabata/contacts/${id}`;
        try {
            const res = await fetch(url, { method: 'DELETE' });
            if (!res.ok) throw new Error(`Status ${res.status}`);
            alert('Contacto eliminado.');
            window.location.reload();
        } catch (err) {
            console.error('Delete error', err);
            alert('No se pudo eliminar el contacto. Revisa la consola.');
        }
    };

    return (
        <div className="contact-card-wrapper">
            <div className="card contact-card shadow-sm">
                <div className="row g-0 align-items-center">
                    <div className="col-md-4">
                        <div className="d-flex align-items-center justify-content-center rounded-start">
                            <img src={`https://i.pravatar.cc/150?img=${id}`} alt="Avatar" className="rounded-circle" />
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="card-body contact-card-body position-relative text-start">
                            <div className="card-actions">
                              <Link to={"/update-contact/" + id} state={{ id }} className="btn btn-sm btn-outline-primary">
                                  <i className="fa-solid fa-pencil"></i>
                              </Link>
                              <button onClick={deleteContact} className="btn btn-sm btn-outline-danger">
                                  <i className="fa-solid fa-trash"></i>
                              </button>
                            </div>
                            <h5 className="card-title mb-3">{name}</h5>
                            <p className="card-text text-secondary mb-2"> <i className="fa-solid fa-phone"></i> {phone}</p>
                            <p className="card-text text-secondary mb-2"> <i className="fa-solid fa-envelope"></i> {email}</p>
                            <p className="card-text text-secondary mb-0"> <i className="fa-solid fa-map-marker"></i> {address}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactCard;