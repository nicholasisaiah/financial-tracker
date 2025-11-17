export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  notes?: string;
}

export const categories = {
  income: ['Gaji', 'Bonus', 'Investasi', 'Lainnya'],
  expense: ['Makanan', 'Transportasi', 'Hiburan', 'Belanja', 'Kesehatan', 'Pendidikan', 'Lainnya']
};