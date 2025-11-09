import { Worker, QueueEvents, Job } from 'bullmq';
import { config } from '../config';
import { JobLogModel } from '../models/JobLog';
import { sendLeadCreatedNotification } from '../services/NotificationService';

const connection = { url: config.redisUrl };

export const notificationWorker = new Worker('notifications', async (job: Job) => {
  await JobLogModel.create({ type: 'notification', refId: String(job.id), payload: job.data, status: 'processing' });
  const res = await sendLeadCreatedNotification(job.data);
  await JobLogModel.create({ type: 'notification', refId: String(job.id), payload: res, status: 'completed' });
}, { connection });

export const logWorker = new Worker('logs', async (job: Job) => {
  await JobLogModel.create({ type: 'log', refId: String(job.id), payload: job.data, status: 'completed' });
}, { connection });

new QueueEvents('notifications', { connection });
new QueueEvents('logs', { connection });
