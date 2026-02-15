export interface Expense {
  id: string;
  description: string;
  amount: number;
  person: 'A' | 'B'; // vos / tu pareja (después lo renombramos lindo)
  month: string; // '2024-09'
  installments: number;
  currentInstallment?: number;
  category?: string;
  createdAt: Date;
}

