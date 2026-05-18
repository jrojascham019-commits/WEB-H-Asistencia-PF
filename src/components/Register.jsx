import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import './Estilo.css';
import { supabase } from '../lib/Supabase.js';

const RegistrarAsistencia = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [date, setDate] = useState('');
  const [module, setModule] = useState('');

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-2 mt-5">
        Registrar Asistencia
      </h1>
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg border border-gray-400 mt-10 justify-center">
        <p className="text-gray-800 text-center mb-8">Acceda a su cuenta para registrar su asistencia. Si no tiene una, cree una <Link to="/signup" className='text-blue-600 underline'>aquí­</Link>.</p>
        <div className="flex flex-col align-left px-auto">
          <input
            id='email'
            type="email"
            placeholder="Correo electrónico"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            id='password'
            type="password"
            placeholder="Contraseña"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            id='date'
            type="date"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <ModuloDropdown selectedModule={module} setSelectedModule={setModule} />
          <button className="align-center mt-6 w-50 bg-indigo-600 text-white px-3 py-2 rounded-md font-bold hover:bg-indigo-700 cursor-pointer transition" onClick={(e) => ExecuteFunctions(email, password, date, module)}>
            Registrar Asistencia
          </button>
        </div>
        </div>
    </div>
  );
};

export default RegistrarAsistencia;


function ModuloDropdown({selectedModule, setSelectedModule}) {
    return (
    <label className="text-gray-700 mx-2 pr-2">Seleccione un módulo:
        <select id="module" value={selectedModule} onChange={e => setSelectedModule(e.target.value)} className="ml-2 border border-gray-300 rounded-md py-2 px-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5">
        <option value="">--Seleccione un módulo--</option>
        <option value="1">Módulo 1 - 8:20-9:30</option>
        <option value="2">Módulo 2 - 9:40-10:50</option>
        <option value="3">Módulo 3 - 11:00-12:10</option>
        <option value="4">Módulo 4 - 12:20-13:30</option>
        <option value="5">Módulo 5 - 13:30-14:50</option>
        <option value="6">Módulo 6 - 14:50-16:00</option>
        <option value="7">Módulo 7 - 16:10-17:20</option>
        <option value="8">Módulo 8 - 17:30-18:40</option>
        </select>
        </label>
    );
}

const handleLogin = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {alert('Error al iniciar sesión: ' + error.message);return false;}
    return true;
};

const registrarModulo = async (email, date, module) => {

    const { data, error } = await supabase
    .from('asistance')
    .insert([
        { email: email, date: date, period: module }
    ]);
    if (error) {
        alert("Error al registrar asistencia: " + error.message);return false
    } else {
        alert("Asistencia registrada exitosamente.");return true
    }
};

const handleLogout = async () => {
    await supabase.auth.signOut();;
};

const ExecuteFunctions = async (email, password,date, module) => {
    const loginSuccess = await handleLogin(email, password);
    if(!loginSuccess){return;}
    
    const register = await registrarModulo(email, date, module)
    
    await handleLogout();
}