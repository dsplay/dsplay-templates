// The English words of each indicator (the i18n keys). `kind` is the chart of the single view.
export const TEXTS = {
  selic: {
    label: 'Selic', name: 'Selic rate', note: 'per year', longNote: 'per year, target set by Copom', head: 'Last 12 months (% per year)', kind: 'line',
  },
  ipca: {
    label: 'IPCA', name: 'Inflation (IPCA)', note: 'in {{month}}', longNote: 'in {{month}}', head: 'IPCA month by month (%)', kind: 'bars',
  },
  ipca12: {
    label: 'IPCA 12 months', name: 'IPCA in 12 months', note: 'through {{month}}', longNote: 'through {{month}}', head: 'IPCA over 12 months (%)', kind: 'line',
  },
  cdi: {
    label: 'CDI', name: 'CDI', note: 'per year', longNote: 'per year', head: 'Last 12 months (% per year)', kind: 'line',
  },
};

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
