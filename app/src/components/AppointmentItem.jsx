function AppointmentItem({ turno, onClick }) {
  return (
    <div 
      onClick={() => onClick(turno.id)}
      className="p-4 mb-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-teal-400 cursor-pointer transition duration-200"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">{turno.mascota}</h3>
        <span className="px-2 py-1 text-xs font-semibold text-teal-800 bg-teal-100 rounded-full">
          {turno.hora}
        </span>
      </div>
    </div>
  );
}

export default AppointmentItem;