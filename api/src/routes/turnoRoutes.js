import express from 'express';
import { getTurnos, getTurnoById } from '../controllers/turnoController.js';

const router = express.Router();

router.get('/turnos', getTurnos);
router.get('/turnos/:id', getTurnoById);

export default router;