import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 5000,
});

export const turnoService = {
  getAll: async () => {
    const respuesta = await api.get('/turnos');
    return respuesta.data;
  },
  getById: async (id) => {
    const respuesta = await api.get(`/turnos/${id}`);
    return respuesta.data;
  }
};