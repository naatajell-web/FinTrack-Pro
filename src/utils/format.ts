import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'dd MMMM yyyy', { locale: id });
};

export const formatInputDate = (date: Date) => {
  return format(date, 'yyyy-MM-dd');
};
