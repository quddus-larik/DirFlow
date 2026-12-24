export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'void';

export interface Invoice {
  id: string;
  number: string;
  customerName: string;
  amountCents: number;
  currency: string;
  status: InvoiceStatus;
  issuedAt: string;
  dueAt: string;
}

export async function listInvoices(signal?: AbortSignal): Promise<Invoice[]> {
  const res = await fetch('/api/billing/invoices', {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!res.ok) {
    throw new Error(`Failed to load invoices (${res.status})`);
  }

  return res.json() as Promise<Invoice[]>;
}
