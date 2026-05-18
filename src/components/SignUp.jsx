import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './Estilo.css';
import { supabase } from '../lib/Supabase.js';

const SignUp = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-2 mt-5">
        Crear Cuenta
      </h1>
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg border border-gray-400 mt-10 justify-center">
        <p className="text-gray-800 text-center mb-8">Cree una nueva cuenta ingresando su nombre y una contraseña.</p>
        <div className="flex flex-col align-left px-auto">
          <input
            id="email"
            type="email"
            placeholder="Correo electrónico"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            id="password"
            type="password"
            placeholder="Contraseña"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5"
          />
          <input
            id="confirm_password"
            type="password"
            placeholder="Verifique su contraseña"
            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-5"
          />
          <button className="align-center mt-6 w-50 bg-indigo-600 text-white px-3 py-2 rounded-md font-bold hover:bg-indigo-700 cursor-pointer transition" onClick={() => registrarUsuario(document.getElementById('email').value, document.getElementById('password').value, document.getElementById('confirm_password').value)}>
            Crear Cuenta
          </button>
        </div>
        </div>
    </div>
  );
};
export default SignUp;

const registrarUsuario = async (email, password, confirmation_password) => {
    if (password !== confirmation_password) {
        alert("Las contraseñas no coinciden.");
        return;
    }
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    if (error) {
        alert("Error al crear la cuenta: " + error.message);
    } else {
        alert("Cuenta creada exitosamente.");
    }
};
