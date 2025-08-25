export default function Modal({ service, onClose }) {
  if (!service) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2>{service.name}</h2>
        <p>{service.description}</p>
        <p>
          <strong>Precio:</strong> ${service.price}
        </p>
      </div>
    </div>
  );
}
