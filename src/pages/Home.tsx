import React from 'react';

// --- Datos de Muestra (Mocks) ---
// Idealmente esto iría en src/data/mockJobs.ts pero lo dejamos aquí para la prueba rápida.
const mockJobs = [
  {
    id: '1',
    title: 'Desarrollador Web Junior',
    company: 'Tech NOA Solutions',
    location: 'Rosario de la Frontera (Remoto)',
    type: 'Tiempo Completo',
    modality: 'Remoto',
    postedAt: 'Hace 2 días'
  },
  {
    id: '2',
    title: 'Técnico en Mantenimiento',
    company: 'Termas Hotel & Spa',
    location: 'Rosario de la Frontera, Zona Centro',
    type: 'Tiempo Completo',
    modality: 'Presencial',
    postedAt: 'Hace 5 horas'
  },
  {
    id: '3',
    title: 'Asistente Administrativo',
    company: 'Citrícola del Norte S.A.',
    location: 'Ruta 9, Parque Industrial',
    type: 'Medio Tiempo',
    modality: 'Híbrido',
    postedAt: 'Hace 1 semana'
  }
];

const categories = [
  { name: 'Tecnología', icon: '💻', count: 12 },
  { name: 'Turismo y Hotelería', icon: '🏨', count: 24 },
  { name: 'Comercio y Ventas', icon: '🏪', count: 38 },
  { name: 'Construcción', icon: '👷‍♂️', count: 15 },
];

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* 1. SECCIÓN HERO (Banner Principal + Buscador) */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Encontrá tu próximo trabajo en nuestra ciudad
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10">
            Conectamos el talento de Rosario de la Frontera con las mejores oportunidades laborales de la región.
          </p>

          {/* Buscador Principal */}
          <div className="bg-white p-2 rounded-lg shadow-lg flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <input 
              type="text" 
              placeholder="Ej: Vendedor, Administrativo, Técnico..." 
              className="flex-grow p-3 rounded-md text-gray-900 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md transition-colors w-full md:w-auto">
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN CATEGORÍAS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Explorar por Categorías</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer flex flex-col items-center text-center">
              <span className="text-4xl mb-4">{cat.icon}</span>
              <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{cat.count} ofertas</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECCIÓN ÚLTIMAS OFERTAS */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-12">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Últimas Ofertas Publicadas</h2>
          <a href="#" className="text-blue-600 hover:text-blue-800 font-medium hidden sm:block">Ver todas las ofertas &rarr;</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col hover:shadow-lg transition-shadow">
              
              <div className="flex-grow">
                <div className="text-sm text-gray-500 mb-2">{job.postedAt}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{job.title}</h3>
                <p className="text-md text-blue-600 font-medium mb-4">{job.company}</p>
                
                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <span className="mr-2">📍</span>
                  {job.location}
                </div>

                {/* Etiquetas (Badges) */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {job.type}
                  </span>
                  <span className="bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {job.modality}
                  </span>
                </div>
              </div>

              <button className="w-full mt-auto bg-gray-50 hover:bg-gray-100 text-gray-900 font-semibold py-2.5 px-4 border border-gray-200 rounded-lg transition-colors">
                Ver Detalles
              </button>
            </div>
          ))}
        </div>
        
        {/* Botón para móviles */}
        <div className="mt-8 text-center sm:hidden">
          <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Ver todas las ofertas &rarr;</a>
        </div>
      </section>

    </div>
  );
};