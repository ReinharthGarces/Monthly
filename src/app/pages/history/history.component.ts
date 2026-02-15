import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesService } from '../../core/services/expenses.service';

@Component({
  selector: 'app-history',
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent {
  
  private expensesService = inject(ExpensesService);

  selectedMonth = this.expensesService.selectedMonth;
  total = this.expensesService.totalBySelectedMonth;
  totalByPerson = this.expensesService.totalByPersonSelectedMonth;

  onMonthChange(month: string) {
    this.expensesService.selectedMonth.set(month);
  }

}
