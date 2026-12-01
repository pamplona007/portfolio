import { useState } from 'react';
import { buildContactMailto, type ContactMessage } from '@/utils/contact';

export function useContact(recipient: string) {
  const [loading, setLoading] = useState(false);

  async function submitContact(data: ContactMessage) {
    setLoading(true);
    try {
      if (!recipient) throw new Error('Missing contact recipient');
      window.location.href = buildContactMailto(data, recipient);
    } finally {
      setLoading(false);
    }
  }

  return { submitContact, loading };
}
