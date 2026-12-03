export const INITIAL_QUOTATIONS = [
  {
    id: 'QT-1041',
    customerName: 'Apex Interiors',
    customerEmail: 'billing@apexinteriors.com',
    customerPhone: '+91 98401 22310',
    title: 'Modular Office Workstations',
    date: '2026-12-03',
    validUntil: '2026-12-18',
    status: 'Sent',
    taxRate: 18,
    discount: 1500,
    notes: 'Includes delivery & on-site installation.',
    items: [
      { id: 1, name: 'Executive Desk Unit', qty: 4, price: 8500 },
      { id: 2, name: 'Ergonomic Mesh Chair', qty: 4, price: 4200 },
    ],
  },
  {
    id: 'QT-1040',
    customerName: 'GreenLeaf Studio',
    customerEmail: 'accounts@greenleaf.io',
    customerPhone: '+91 97890 45120',
    title: 'Brand Website & Portal',
    date: '2026-12-01',
    validUntil: '2026-12-15',
    status: 'Approved',
    taxRate: 18,
    discount: 0,
    notes: '50% advance on approval.',
    items: [
      { id: 1, name: 'UI/UX Design Package', qty: 1, price: 18000 },
      { id: 2, name: 'React Frontend Setup', qty: 1, price: 24000 },
    ],
  },
  {
    id: 'QT-1039',
    customerName: 'Horizon Traders',
    customerEmail: 'orders@horizontraders.in',
    customerPhone: '+91 94431 77890',
    title: 'POS Hardware Bundle',
    date: '2026-11-28',
    validUntil: '2026-12-12',
    status: 'Draft',
    taxRate: 12,
    discount: 500,
    notes: '1-year onsite warranty included.',
    items: [
      { id: 1, name: 'Thermal Receipt Printer', qty: 3, price: 4500 },
      { id: 2, name: 'Barcode Scanner Pro', qty: 3, price: 2800 },
    ],
  },
];

export const INITIAL_BILLS = [
  {
    id: 'INV-2085',
    customerName: 'GreenLeaf Studio',
    customerEmail: 'accounts@greenleaf.io',
    quotationId: 'QT-1040',
    title: 'Brand Website & Portal (Phase 1)',
    date: '2026-12-02',
    dueDate: '2026-12-10',
    amount: 49560,
    paidAmount: 49560,
    status: 'Paid',
    method: 'UPI / Bank Transfer',
  },
  {
    id: 'INV-2084',
    customerName: 'Metro Logistics',
    customerEmail: 'finance@metrologistics.com',
    quotationId: 'QT-1035',
    title: 'Warehouse Rack Installation',
    date: '2026-11-29',
    dueDate: '2026-12-06',
    amount: 34200,
    paidAmount: 15000,
    status: 'Pending',
    method: 'Bank Transfer',
  },
  {
    id: 'INV-2083',
    customerName: 'Vanguard Retail',
    customerEmail: 'pay@vanguardretail.in',
    quotationId: 'QT-1031',
    title: 'Annual Display Maintenance',
    date: '2026-11-20',
    dueDate: '2026-11-30',
    amount: 18500,
    paidAmount: 0,
    status: 'Overdue',
    method: 'Pending',
  },
  {
    id: 'INV-2082',
    customerName: 'Kaveri Foods',
    customerEmail: 'info@kaverifoods.com',
    quotationId: 'QT-1028',
    title: 'Packaging Label Print Run',
    date: '2026-11-18',
    dueDate: '2026-11-25',
    amount: 12800,
    paidAmount: 12800,
    status: 'Paid',
    method: 'Card',
  },
];

export function calcQuotationTotals(quote) {
  const subtotal = (quote.items || []).reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );
  const discount = Number(quote.discount || 0);
  const taxable = Math.max(0, subtotal - discount);
  const taxAmount = Math.round((taxable * Number(quote.taxRate || 0)) / 100);
  const total = taxable + taxAmount;
  return { subtotal, discount, taxAmount, total };
}

export function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}


export const QUOTATION_TEMPLATES = [
  {
    id: 'qt-indigo',
    name: 'Classic Indigo',
    accent: '#8489F5',
    bg: '#FFFFFF',
    headerBg: '#EEF0FF',
    text: '#14161B',
    badge: 'Modern SaaS',
  },
  {
    id: 'qt-tangerine',
    name: 'Tangerine Bold',
    accent: '#FA9F63',
    bg: '#FFFDFB',
    headerBg: '#FFF1E6',
    text: '#2F1A0D',
    badge: 'Warm Studio',
  },
  {
    id: 'qt-dark',
    name: 'Executive Dark',
    accent: '#23252A',
    bg: '#FFFFFF',
    headerBg: '#23252A',
    text: '#FFFFFF',
    badge: 'Corporate',
  },
  {
    id: 'qt-lavender',
    name: 'Soft Lavender',
    accent: '#7479EC',
    bg: '#FAF9FF',
    headerBg: '#E6E8FF',
    text: '#1E1B4B',
    badge: 'Creative',
  },
  {
    id: 'qt-minimal',
    name: 'Minimal Mono',
    accent: '#111827',
    bg: '#FFFFFF',
    headerBg: '#F3F4F6',
    text: '#111827',
    badge: 'Clean Print',
  },
];

export const BILLING_TEMPLATES = [
  {
    id: 'inv-ledger',
    name: 'Clean Ledger',
    accent: '#23252A',
    bg: '#FFFFFF',
    headerBg: '#F7F8FA',
    text: '#14161B',
    badge: 'Standard',
  },
  {
    id: 'inv-periwinkle',
    name: 'Periwinkle Pro',
    accent: '#8489F5',
    bg: '#FFFFFF',
    headerBg: '#8489F5',
    text: '#FFFFFF',
    badge: 'Branded',
  },
  {
    id: 'inv-peach',
    name: 'Warm Peach',
    accent: '#EA580C',
    bg: '#FFFBF7',
    headerBg: '#FFEDD5',
    text: '#431407',
    badge: 'Retail',
  },
  {
    id: 'inv-emerald',
    name: 'Mint Receipt',
    accent: '#16A34A',
    bg: '#FFFFFF',
    headerBg: '#DCFCE7',
    text: '#14532D',
    badge: 'Paid Focus',
  },
  {
    id: 'inv-slate',
    name: 'Slate Compact',
    accent: '#334155',
    bg: '#FFFFFF',
    headerBg: '#1E293B',
    text: '#FFFFFF',
    badge: 'Compact',
  },
];

export const INITIAL_SETTINGS = {
  companyName: 'QuoteBill Studio Pvt. Ltd.',
  companyLogo: '',
  gstNumber: '33AABCU9603R1ZM',
  gstPercentage: 18,
  address: '42, Anna Salai, Teynampet, Chennai - 600018, Tamil Nadu',
  phone: '+91 98400 12345',
  email: 'accounts@quotebill.in',
  website: 'www.quotebill.in',
  footerNote: 'Thank you for your business! Subject to local jurisdiction.',
  quotationTemplate: 'qt-indigo',
  billingTemplate: 'inv-periwinkle',
};


export const INITIAL_PRODUCTS = [
  { id: 1, name: 'Executive Desk Unit', price: 8500, scope: 'Quotation' },
  { id: 2, name: 'Ergonomic Mesh Chair', price: 4200, scope: 'Quotation' },
  { id: 3, name: 'UI/UX Design Package', price: 18000, scope: 'Both' },
  { id: 4, name: 'React Frontend Setup', price: 24000, scope: 'Both' },
  { id: 5, name: 'Thermal Receipt Printer', price: 4500, scope: 'Quotation' },
  { id: 6, name: 'Barcode Scanner Pro', price: 2800, scope: 'Quotation' },
  { id: 7, name: 'Monthly Maintenance Retainer', price: 12000, scope: 'Billing' },
  { id: 8, name: 'Warehouse Rack Installation', price: 34200, scope: 'Billing' },
  { id: 9, name: 'Annual Display Maintenance', price: 18500, scope: 'Billing' },
  { id: 10, name: 'Packaging Label Print Run', price: 12800, scope: 'Both' },
];


export function collectUniqueCustomers(quotations = [], bills = []) {
  const map = new Map();
  [...quotations, ...bills].forEach((rec) => {
    const name = (rec.customerName || '').trim();
    if (!name) return;
    const key = name.toLowerCase();
    const existing = map.get(key) || { name, email: '', phone: '' };
    map.set(key, {
      name,
      email: existing.email || rec.customerEmail || '',
      phone: existing.phone || rec.customerPhone || '',
    });
  });
  return Array.from(map.values());
}

export function downloadCsv(filename, headers, rows) {
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
