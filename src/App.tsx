import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import {Home} from './pages/Home';
function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <Home />

      {/* Contenido principal de la página (El Hero, etc. irá aquí) */}
      <main className="flex-grow">
 
      </main>

      <Footer />
    </div>
  );
}

export default App;