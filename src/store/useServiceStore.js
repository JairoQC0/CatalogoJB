import { create } from "zustand";

const servicesData = [
  {
    id: 1,
    name: "Diseño Web",
    price: 300,
    description:
      "Creación de sitios web personalizados y optimizados para diferentes dispositivos.",
  },
  {
    id: 2,
    name: "SEO",
    price: 200,
    description:
      "Optimización en buscadores para mejorar tu visibilidad en Google y atraer más clientes.",
  },
  {
    id: 3,
    name: "Mantenimiento",
    price: 150,
    description:
      "Soporte técnico, actualizaciones y mejoras constantes de tu sitio web.",
  },
  {
    id: 4,
    name: "Marketing Digital",
    price: 400,
    description:
      "Estrategias de marketing online para captar clientes potenciales.",
  },
  {
    id: 5,
    name: "Redes Sociales",
    price: 250,
    description:
      "Gestión profesional de redes sociales para aumentar tu alcance.",
  },
  {
    id: 6,
    name: "Consultoría",
    price: 500,
    description: "Asesoría estratégica para tu negocio digital.",
  },
  {
    id: 7,
    name: "Hosting",
    price: 100,
    description: "Alojamiento seguro y confiable para tu página web.",
  },
  {
    id: 8,
    name: "Dominio",
    price: 20,
    description:
      "Registro y administración de tu nombre de dominio personalizado.",
  },
  {
    id: 9,
    name: "Email Corporativo",
    price: 80,
    description: "Correo profesional con tu propio dominio.",
  },
  {
    id: 10,
    name: "E-commerce",
    price: 600,
    description:
      "Tienda online completa con carrito de compras y pasarela de pago.",
  },
];

export const useServiceStore = create((set, get) => ({
  services: servicesData,
  selected: [],

  toggleService: (service) => {
    const { selected } = get();
    if (selected.some((s) => s.id === service.id)) {
      set({ selected: selected.filter((s) => s.id !== service.id) });
    } else {
      set({ selected: [...selected, service] });
    }
  },

  clearServices: () => set({ selected: [] }),
}));
