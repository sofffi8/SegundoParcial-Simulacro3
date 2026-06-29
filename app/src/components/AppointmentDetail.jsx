function AppointmentDetail({ turno }) {
  if (!turno) {
    return <p className="text-gray-400 italic text-center py-8">Selecciona un turno para ver su detalle.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-teal-500">
      <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Ficha: {turno.mascota}</h2>
      <div className="space-y-2 bg-gray-50 p-4 rounded-lg text-sm mt-3">
        <p className="text-gray-600"><strong>ID:</strong> {turno.id}</p>
        <p className="text-gray-600"><strong>Especie:</strong> {turno.especie}</p>
        <p className="text-gray-600"><strong>Propietario:</strong> {turno.propietario}</p>
        <p className="text-gray-600"><strong>Veterinario Asignado:</strong> {turno.veterinario}</p>
        <p className="text-gray-600"><strong>Hora:</strong> {turno.hora} hs</p>
        <p className="text-gray-600"><strong>Motivo:</strong> {turno.motivo || 'Sin especificar.'}</p>
      </div>
    </div>
  );
}

export default AppointmentDetail;