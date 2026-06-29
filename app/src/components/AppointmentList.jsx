import AppointmentItem from './AppointmentItem';

function AppointmentList({ turnos, onSelectTurno }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">Turnos del Día</h2>
      {turnos.length === 0 ? (
        <p className="text-gray-500 italic text-center py-4">No hay turnos agendados.</p>
      ) : (
        turnos.map((turno) => (
          <AppointmentItem 
            key={turno.id} 
            turno={turno} 
            onClick={onSelectTurno} 
          />
        ))
      )}
    </div>
  );
}

export default AppointmentList;