import { useState } from "react";
import "./styles.css";

function ServiceList({ services, selected, toggleService }) {
  const [modalService, setModalService] = useState(null);

  return (
    <>
      <ul className="list">
        {services.map((service) => (
          <li key={service.id} className="list-item">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={selected.some((s) => s.id === service.id)}
                onChange={() => toggleService(service)}
              />
              <span
                className="service-name"
                onClick={() => setModalService(service)}
              >
                {service.name}
              </span>
            </label>
            <span className="price">S/.{service.price}</span>
          </li>
        ))}
      </ul>

      {modalService && (
        <div className="modal-overlay" onClick={() => setModalService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setModalService(null)}
            >
              ×
            </button>
            <h2>{modalService.name}</h2>
            <p>{modalService.description}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default ServiceList;
