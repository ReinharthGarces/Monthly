import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gastos.component.html',
})
export class GastosComponent {

  private fb = inject(FormBuilder);

  expenseForm = this.fb.nonNullable.group({
    person: ['', Validators.required],
    description: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    month: ['', Validators.required],
    installments: [1, Validators.min(1)],
  });

  submit() {
    if (this.expenseForm.invalid) return;

    const expense = this.expenseForm.getRawValue();
    console.log(expense);
  }
}


