import { useState, useEffect } from 'react';
import { turnoService } from './api/axios.js';
import AppointmentList from './components/AppointmentList';
import AppointmentDetail from './components/AppointmentDetail';

function App() {
  const [turnos, setTurnos] = useState([]);
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarTurnos = async () => {
      try {
        const respuesta = await turnoService.getAll();
        if (respuesta.estado) {
          setTurnos(respuesta.data);
        }
      } catch (err) {
        setError("No se pudo conectar con el servidor.");
      } finally {
        setCargando(false);
      }
    };
    cargarTurnos();
  }, []);

  const handleSeleccionarTurno = async (id) => {
    try {
      const respuesta = await turnoService.getById(id);
      if (respuesta.estado) {
        setTurnoSeleccionado(respuesta.data);
      }
    } catch (err) {
      alert("Error al traer el detalle.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Panel de Citas Veterinarias</h1>
      </header>

      {error && <p className="text-red-500 font-bold mb-4">{error}</p>}

      {cargando ? (
        <p>Cargando turnos...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AppointmentList turnos={turnos} onSelectTurno={handleSeleccionarTurno} />
          <div>
            <h2 className="text-xl font-bold text-gray-700 mb-4">Detalle de Atención</h2>
            <AppointmentDetail turno={turnoSeleccionado} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;