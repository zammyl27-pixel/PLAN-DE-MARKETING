import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-16 md:py-24 px-6 md:px-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img 
          src="https://picsum.photos/seed/tech-bg/1920/1080" 
          alt="Background" 
          className="w-full h-full object-cover filter grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-secondary leading-tight mb-6">
            Tecnología confiable para que tu empresa nunca se detenga
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            Servicios tecnológicos integrales para PYMES en Santo Domingo. 
            Tu aliado estratégico en el crecimiento digital.
          </p>
          <button className="bg-primary text-white px-8 py-4 rounded-md font-bold hover:bg-secondary transition-all shadow-lg shadow-primary/20">
            Solicita tu diagnóstico tecnológico gratis
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://picsum.photos/seed/it-team/800/600" 
              alt="IT Team Working" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
}
