import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth';
import { createClient, getAllClients, getClient, updateClientConfig } from '../services/ClientService';

const router = Router();

router.post('/', auth(), requireRole('admin'), async (req, res) => {
  const c = await createClient(req.body);
  return res.status(201).json(c);
});

router.get('/', auth(), requireRole('admin'), async (req, res) => {
  const c = await getAllClients();
  return res.status(200).json(c);
});

router.get('/:id', auth(), async (req, res) => {
  const c = await getClient(req.params.id);
  return res.status(200).json(c);
});

router.patch('/:id/config', auth(), async (req, res) => {
  const c = await updateClientConfig(req.params.id, req.body.fieldDefs);
  return res.status(200).json(c);
});

export default router;
