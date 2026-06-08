import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo / Branding */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            {/* Un icono de placeholder para el logo */}
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">
              RF
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 leading-tight">Portal de Empleo</span>
              <span className="text-xs text-gray-500 font-medium">Rosario de la Frontera</span>
            </div>
          </div>

          {/* Enlaces de Navegación (Desktop) */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">Inicio</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Buscar Empleo</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Para Empresas</a>
          </div>

          {/* Botones de Acción */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Iniciar Sesión
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm">
              Registrarse
            </button>
          </div>

          {/* Menú Hamburguesa (Mobile) - Solo visual */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};