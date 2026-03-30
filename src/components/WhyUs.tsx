import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const benefits = [
  "Compromiso local en Santo Domingo",
  "Atención personalizada y cercana",
  "Soluciones a medida para tu presupuesto",
  "Especialistas certificados y actualizados",
  "Enfoque proactivo en la eficiencia"
];

export default function WhyUs() {
  return (
    <section className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-primary font-semibold mb-4 block">¿Por qué elegir a IT Partner 360?</span>
          <h2 className="text-4xl font-bold text-secondary leading-tight mb-8">
            Expertos en impulsar el crecimiento de las PYMES
          </h2>
        </div>

        <div className="space-y-8">
          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-gray-700 font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                {benefit}
              </motion.li>
            ))}
          </ul>
          
          <button className="bg-secondary text-white px-8 py-3 rounded-md font-bold hover:bg-primary transition-colors">
            Conoce nuestra historia
          </button>
        </div>
      </div>
    </section>
  );
}
