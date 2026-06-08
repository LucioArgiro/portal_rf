import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Columna 1: Info Municipal */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Municipalidad de Rosario de la Frontera</h3>
            <p className="text-sm mb-2">Construyendo oportunidades para nuestra ciudad termal.</p>
            <div className="text-sm space-y-1 mt-4">
              <p>📍 Güemes 245, Rosario de la Frontera, Salta</p>
              <p>📞 0800-555-EMPLEO (Ficticio)</p>
              <p>✉️ empleo@rosariodelafrontera.gob.ar</p>
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Enlaces Útiles</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contacto de Soporte</a></li>
            </ul>
          </div>

          {/* Columna 3: Para Empleadores */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">¿Buscás talento?</h3>
            <p className="text-sm mb-4">
              Publicá tus ofertas laborales de manera gratuita y conectá con los mejores perfiles de la ciudad.
            </p>
            <button className="bg-slate-700 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-600 transition-colors w-full sm:w-auto">
              Publicar un empleo
            </button>
          </div>

        </div>

        {/* Línea divisoria y Copyright */}
        <div className="border-t border-slate-700 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Bolsa de Trabajo Municipal - Rosario de la Frontera. Proyecto de muestra.</p>
        </div>
      </div>
    </footer>
  );
};