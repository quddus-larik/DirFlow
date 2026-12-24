export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'void';

export interface Invoice {
  id: string;
  number: string;
  issuedAt: string;
  amountCents: number;
  currency: string;
  status: InvoiceStatus;
}

export async function getInvoices(signal?: AbortSignal): Promise<Invoice[]> {
  const res = await fetch('/api/billing/invoices', { signal });
  if (!res.ok) throw new Error('Failed to load invoices');
  return res.json() as Promise<Invoice[]>;
}
