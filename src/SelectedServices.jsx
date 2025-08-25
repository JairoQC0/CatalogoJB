import emailjs from "emailjs-com";
import { useState } from "react";

function SelectedServices({ selected, toggleService }) {
  const [empresa, setEmpresa] = useState("");
  const total = selected.reduce((sum, s) => sum + s.price, 0);

  const enviarCorreo = () => {
    if (!empresa) {
      alert("Por favor ingresa el nombre de la empresa.");
      return;
    }

    if (selected.length === 0) {
      alert("Selecciona al menos un servicio.");
      return;
    }

    const serviciosTexto = selected
      .map((s) => `${s.name} - $${s.price}`)
      .join("\n");

    const templateParams = {
      empresa,
      servicios: serviciosTexto,
      total: `$${total}`,
    };

    emailjs
      .send(
        "service_ibawz4k",
        "template_5rh894o",
        templateParams,
        "DuExi-0wjn-jOEQkv"
      )
      .then(
        (response) => {
          alert("Reporte enviado correctamente ✅");
          console.log("SUCCESS!", response.status, response.text);
        },
        (err) => {
          alert("Error al enviar el correo ❌");
          console.error("FAILED...", err);
        }
      );
  };

  return (
    <div className="card">
      <h2>Servicios Seleccionados</h2>
      <input
        type="text"
        placeholder="Nombre de la empresa"
        value={empresa}
        onChange={(e) => setEmpresa(e.target.value)}
        className="empresa-input"
      />

      {selected.length === 0 ? (
        <p className="empty">No has seleccionado nada aún.</p>
      ) : (
        <ul className="selected-list">
          {selected.map((s) => (
            <li key={s.id} className="selected-item">
              <span>{s.name}</span>
              <div className="selected-actions">
                <span className="price">S/.{s.price}</span>
                <button className="remove-btn" onClick={() => toggleService(s)}>
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <hr />
      <div className="total">
        <span>Total:</span>
        <span className="total-price">S/.{total}</span>
      </div>

      {selected.length > 0 && (
        <button className="clear-btn" onClick={enviarCorreo}>
          Enviar Reporte por Correo
        </button>
      )}
    </div>
  );
}

export default SelectedServices;
