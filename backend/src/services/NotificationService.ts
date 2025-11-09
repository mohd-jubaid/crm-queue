export async function sendLeadCreatedNotification(p: { clientId: string; leadId: string; data: Record<string,unknown> }) {
  // Will Plug-in email/SMS provider here in order to notify for created lead
  return { delivered: true, payload: p };
}
