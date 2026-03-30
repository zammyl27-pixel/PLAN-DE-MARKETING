import { Headphones, Wrench, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: "Soporte Técnico",
    description: "Asistencia remota y presencial rápida para resolver incidencias informáticas. Disponibilidad garantizada.",
    icon: <Headphones className="w-8 h-8 text-primary" />,
  },
  {
    title: "Mantenimiento Preventivo",
    description: "Optimización continua de tus equipos y redes para evitar problemas antes de que ocurran.",
    icon: <Wrench className="w-8 h-8 text-primary" />,
  },
  {
    title: "Ciberseguridad Avanzada",
    description: "Protección robusta contra amenazas digitales para asegurar los datos de tu empresa.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
  }
];

export default function Services() {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-secondary mb-12">Nuestros Servicios</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col items-start"
            >
              <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <button className="mt-auto text-sm font-semibold text-primary bg-blue-50 px-4 py-2 rounded hover:bg-blue-100 transition-colors">
                Más información
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
