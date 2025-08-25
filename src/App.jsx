import { useState } from "react";
import ServiceList from "./ServiceList";
import SelectedServices from "./SelectedServices";
import { useServiceStore } from "./store/useServiceStore";
import Modal from "./components/Modal";
import "./styles.css";

function App() {
  const services = useServiceStore((state) => state.services);
  const selected = useServiceStore((state) => state.selected);
  const toggleService = useServiceStore((state) => state.toggleService);

  const [openService, setOpenService] = useState(null);

  return (
    <div className="app-container">
      <div className="catalog-container">
        <div className="services-list">
          <h1>Catálogo de Servicios - Programación Web</h1>
          <ServiceList
            services={services}
            selected={selected}
            toggleService={toggleService}
            onServiceClick={setOpenService}
          />
        </div>
        <div className="selected-card">
          <SelectedServices selected={selected} toggleService={toggleService} />
        </div>
      </div>

      <Modal service={openService} onClose={() => setOpenService(null)} />
    </div>
  );
}

export default App;
