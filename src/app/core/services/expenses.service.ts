import { Injectable, signal, computed } from '@angular/core';
import { Expense } from '../models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpensesService {

  private _expenses = signal<Expense[]>([]);

  expenses = this._expenses.asReadonly();

  total = computed(() =>
    this._expenses().reduce((sum, e) => sum + e.amount, 0)
  );

  add(expense: Expense) {
    this._expenses.update(current => [...current, expense]);
  }

  remove(id: string) {
    this._expenses.update(current =>
      current.filter(e => e.id !== id)
    );
  }

//Todos los consumos ordenados por fecha descendente
    orderedExpenses = computed(() => {
      return [...this._expenses()]
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    });

    // 🔹 Total por persona
    totalByPerson = computed(() => {
    const expenses = this._expenses();

    const totalA = expenses
      .filter(e => e.person === 'A')
      .reduce((sum, e) => sum + e.amount, 0);

    const totalB = expenses
      .filter(e => e.person === 'B')
      .reduce((sum, e) => sum + e.amount, 0);

    return { totalA, totalB };
  });


// Funcionalidad para el historial por mes
  selectedMonth = signal<string | null>(null);
  expensesBySelectedMonth = computed(() => {
  const month = this.selectedMonth();
  if (!month) return [];

  return this._expenses().filter(e => e.month === month);
});
totalBySelectedMonth = computed(() => {
  return this.expensesBySelectedMonth()
    .reduce((sum, e) => sum + e.amount, 0);
});

totalByPersonSelectedMonth = computed(() => {
  const expenses = this.expensesBySelectedMonth();

  const totalA = expenses
    .filter(e => e.person === 'A')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalB = expenses
    .filter(e => e.person === 'B')
    .reduce((sum, e) => sum + e.amount, 0);

  return { totalA, totalB };
});

}
