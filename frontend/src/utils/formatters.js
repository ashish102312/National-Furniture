export function formatINR(amount, currency = 'INR') {
  if (amount === null || amount === undefined || amount === '') {
    return 'Price on Bespoke Quote';
  }
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `₹${Number(amount).toLocaleString('en-IN')}`;
  }
}

export function formatStockStatus(status) {
  const labels = {
    'made-to-order': 'Made to Order',
    'in-stock': 'Studio Ready',
    limited: 'Limited Edition',
    archived: 'Archived',
  };
  return labels[status] || 'Bespoke';
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
