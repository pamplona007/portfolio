import { useState } from 'react';
import { buildContactMailto, type ContactMessage } from '@/utils/contact';

export function useContact(recipient: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitContact(data: ContactMessage) {
    setLoading(true);
    setError(null);
    try {
      if (!recipient) throw new Error('Missing contact recipient');
      window.location.href = buildContactMailto(data, recipient);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to open email';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { submitContact, loading, error };
}
