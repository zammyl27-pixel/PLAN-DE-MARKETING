import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">IT</span>
        </div>
        <span className="text-secondary font-bold text-xl tracking-tight">Partner 360</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-1">Inicio</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Nosotros</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Servicios</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Planes</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Proyectos</a>
      </div>

      <button className="bg-primary text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-secondary transition-colors">
        Contacto
      </button>
    </nav>
  );
}
