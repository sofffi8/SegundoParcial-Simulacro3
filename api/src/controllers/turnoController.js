import Turno from '../models/Turno.js';

export const getTurnos = async (req, res) => {
  try {
    const turnos = await Turno.findAll();
    res.json({ estado: true, data: turnos });
  } catch (error) {
    console.error("Error en getTurnos:", error);
    res.status(500).json({ estado: false, error: 'Error al obtener los turnos.' });
  }
};

// GET /turnos/:id -> Detalle por ID
export const getTurnoById = async (req, res) => {
  const { id } = req.params;
  try {
    const turnoEncontrado = await Turno.findByPk(id);
    if (!turnoEncontrado) {
      return res.status(404).json({ estado: false, error: 'Turno no encontrado.' });
    }
    res.json({ estado: true, data: turnoEncontrado });
  } catch (error) {
    console.error("Error en getTurnoById:", error);
    res.status(500).json({ estado: false, error: 'Error al obtener el detalle del turno.' });
  }
};