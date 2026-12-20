const APP_ORIGIN = process.env.APP_ORIGIN || 'http://localhost:3000';
const EMAIL_FROM = process.env.EMAIL_FROM || 'security@craftwork.example.com';

async function sendViaHttpsProvider(payload: { to: string; subject: string; text: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not configured.');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: EMAIL_FROM, to: [payload.to], subject: payload.subject, text: payload.text }),
  });
  if (!res.ok) throw new Error(`Email provider rejected request (${res.status}).`);
}

export async function sendVerificationEmail(to: string, rawToken: string) {
  await sendViaHttpsProvider({ to, subject: 'Verify your craftwork* Enterprise email', text: `Verify: ${APP_ORIGIN}/auth/verify-email?token=${encodeURIComponent(rawToken)}` });
}
export async function sendPasswordResetEmail(to: string, rawToken: string) {
  await sendViaHttpsProvider({ to, subject: 'Password reset — craftwork* Enterprise', text: `Reset: ${APP_ORIGIN}/auth/reset-password?token=${encodeURIComponent(rawToken)}` });
}
export async function sendSecurityAlertEmail(to: string, eventDescription: string) {
  await sendViaHttpsProvider({ to, subject: 'Security alert — craftwork* Enterprise', text: `Security alert: ${eventDescription}` });
}
