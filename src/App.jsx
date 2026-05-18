import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CalendarioAsistencia from './components/Calendar';
import RegistrarAsistencia from './components/Register';
import SignUp from './components/SignUp';
import {supabase} from './lib/Supabase.js';

// Creamos un componente rápido para la página de Inicio
const PaginaInicio = () => (
  <div className="flex flex-col items-center justify-center mt-20 text-center">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">Bienvenido</h1>
    <p className="text-gray-600 mb-8">Esta es la página web de registro de asistencia a preparación física de la selección de ginasia rítmica UC.</p>
    <Link 
      to="/calendario" 
      className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
    >
      Ir al Calendario
    </Link>
  </div>
);

function App() {
  return (
    // BrowserRouter envuelve toda tu app para habilitar las rutas
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        
        <nav className="bg-indigo-800 text-white p-4 shadow-md">
          <div className="max-w-6xl mx-auto flex gap-6 items-center">
            <span className="font-extrabold text-xl mr-4">Asistencia PF</span>
            <Link to="/" className="hover:text-indigo-300 font-semibold transition">Inicio</Link>
            <Link to="/calendario" className="hover:text-indigo-300 font-semibold transition">Calendario</Link>
            <Link to="/registro" className="hover:text-indigo-300 font-semibold transition">Registrar Asistencia</Link>
            <Link to="/asistencias" className="hover:text-indigo-300 font-semibold transition">Mis asistencias</Link>
          </div>
        </nav>


        <div className="p-4">
          <Routes>
            <Route path="/" element={<PaginaInicio />} />
            <Route path="/calendario" element={<CalendarioAsistencia />} />
            <Route path="/registro" element={<RegistrarAsistencia />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/asistencias" element={<div className="text-center mt-20 text-gray-600">Aquí se mostrarán tus asistencias registradas (próximamente).</div>} />
          </Routes>
        </div>
      
      </div>
    </BrowserRouter>
  );
}

export default App;