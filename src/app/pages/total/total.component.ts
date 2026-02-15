import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesService } from '../../core/services/expenses.service';

@Component({
  selector: 'app-total',
  imports: [CommonModule],
  templateUrl: './total.component.html',
  styleUrl: './total.component.scss'
})
export class TotalComponent {
  private expensesService = inject(ExpensesService);

  total = this.expensesService.total;
  totalByPerson = this.expensesService.totalByPerson;

}
