import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesService } from '../../core/services/expenses.service';

@Component({
  selector: 'app-upcoming',
  imports: [CommonModule],
  templateUrl: './upcoming.component.html',
  styleUrl: './upcoming.component.scss'
})
export class UpcomingComponent {

  private expensesService = inject(ExpensesService);
  orderedExpenses = this.expensesService.orderedExpenses;

}
