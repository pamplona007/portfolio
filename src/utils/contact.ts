export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export function buildContactMailto(message: ContactMessage, recipient: string): string {
  const subject = `Portfolio contact — ${message.name}`;
  const body = `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
