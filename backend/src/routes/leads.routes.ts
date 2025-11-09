import { Router } from 'express';
import { auth } from '../middleware/auth';
import { withClientScope } from '../middleware/clientContext';
import { createLead, listLeads, updateLead, removeLead } from '../services/LeadService';

const router = Router();

router.use(auth(), withClientScope);

router.get('/', async (req, res) => {
  const r = await listLeads((req as any).clientId, req.query);
  res.status(200).json(r);
});

router.post('/', async (req, res) => {
  const lead = await createLead((req as any).clientId, req.body);
  res.status(201).json(lead);
});

router.put('/:id', async (req, res) => {
  const lead = await updateLead((req as any).clientId, req.params.id, req.body);
  res.status(200).json(lead);
});

router.delete('/:id', async (req, res) => {
  const r = await removeLead((req as any).clientId, req.params.id);
  res.status(200).json(r);
});

export default router;
