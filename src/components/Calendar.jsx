import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import './Estilo.css';
import { supabase } from '../lib/Supabase.js';

const MODULOS = {
    1: {title: 'Módulo 1', startTime: '08:20', endTime: '09:30' },
    2: {title: 'Módulo 2', startTime: '09:40', endTime: '10:50' },
    3: {title: 'Módulo 3', startTime: '11:00', endTime: '12:10' },
    4: {title: 'Módulo 4', startTime: '12:20', endTime: '13:30' },
    5: {title: 'Módulo 5', startTime: '13:30', endTime: '14:50' },
    6: {title: 'Módulo 6', startTime: '14:50', endTime: '16:00' },
    7: {title: 'Módulo 7', startTime: '16:10', endTime: '17:20' },
    8: {title: 'Módulo 8', startTime: '17:30', endTime: '18:40' },
};

const CalendarioAsistencia = () => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [moduloSeleccionado, setModuloSeleccionado] = useState(null);
  const [Modulos, setModulos] = useState([]);

  useEffect(() => {
    const obtenerAsistencias = async () => {
    const { data, error } = await supabase
    .from('asistance')
    .select('email, date, period');

  if (error) {
    alert("Error al obtener asistencias: " + error.message);return;}
  console.log("Asistencias obtenidas:", data);
  const AsistenciaBloque = {};

  const eventos = data.map(asistencia => {
    const usuario = asistencia.email;
    const dia = asistencia.date;
    const modulo_id = asistencia.period;

    const modulo_titulo_st_end = MODULOS[modulo_id];
    const bloque = `${dia}-${modulo_id}`;

    if (!AsistenciaBloque[bloque]) {
      AsistenciaBloque[bloque] = {
        id: bloque,
        title: modulo_titulo_st_end.title,
        start: `${dia}T${modulo_titulo_st_end.startTime}:00`,
        end: `${dia}T${modulo_titulo_st_end.endTime}:00`,
        Contenedor_Asistentes: {
          asistentes: [usuario]
        }
      };
    } else {
      AsistenciaBloque[bloque].Contenedor_Asistentes.asistentes.push(usuario);
    }
    });
    const ModulosActualizados = Object.values(AsistenciaBloque);
    setModulos(ModulosActualizados);
  };
  obtenerAsistencias();

  }, []);
  

  const handleEventClick = (clickInfo) => {
    setModuloSeleccionado({
      id: clickInfo.event.id,
      titulo: clickInfo.event.title,
      asistentes: clickInfo.event.extendedProps.Contenedor_Asistentes.asistentes,
    });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setModuloSeleccionado(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md mt-10 relative">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-2 mt-5">
        Asistencia a PF
      </h1>
      
      <FullCalendar
        plugins={[timeGridPlugin]}
        initialView="timeGridWeek"
        events={Modulos}
        eventClick={handleEventClick}
        slotMinTime="08:00:00"
        slotMaxTime="19:00:00"
        allDaySlot={false}
        weekends={false}
        height= "auto"
      />
      <div className="flex justify-center mt-4">
      <Link to="/registro" className="cssbuttons-io-button">
        Registrar asistencia
        <div className="icon">
          <svg
            height="24"
            width="24"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 0h24v24H0z" fill="none"></path>
            <path
              d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </Link>
      </div>
      {modalAbierto && moduloSeleccionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96 max-w-[90%]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {moduloSeleccionado.titulo}
              </h2>
              <button 
                onClick={cerrarModal}
                className="text-gray-500 hover:text-red-500 font-bold text-2xl leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>
            <div className="mb-6 bg-gray-50 p-3 rounded border border-gray-200">
              <h3 className="font-semibold text-gray-700 mb-2">Asistentes registrados:</h3>
              <ul className="list-disc pl-5 text-gray-600 text-sm">
                <ListaAsistentes asistentes={moduloSeleccionado.asistentes} />
              </ul>
            </div>
          </div>
        </div>)}
    </div>
  );
};
export default CalendarioAsistencia;

const ListaAsistentes = ({asistentes}) => {
  return (
    <ul className="list-disc pl-5 text-gray-600 text-sm">
      {asistentes.map((asistente, index) => (
        <li key={index}>{asistente}</li>
      ))}
    </ul>
  );
};
