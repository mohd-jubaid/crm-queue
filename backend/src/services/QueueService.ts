import { Queue } from 'bullmq';
import { config } from '../config';

export const queues = {
  notifications: new Queue('notifications', { connection: { url: config.redisUrl } }),
  logs: new Queue('logs', { connection: { url: config.redisUrl } })
};

export function enqueueLeadCreated(payload: any) {
  return Promise.all([
    queues.notifications.add('lead.created.notify', payload, { removeOnComplete: 100, attempts: 3 }),
    queues.logs.add('lead.created.log', payload, { removeOnComplete: 100, attempts: 2 })
  ]);
}
