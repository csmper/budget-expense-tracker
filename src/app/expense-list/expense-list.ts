
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.scss'],
  imports: [FormsModule]
})

export class ExpenseList {
  amount: number | null = null;
  category: string = '';
  date: string = '';
  notes: string = '';

  readonly availableCategories = signal(['Food', 'Rent', 'Utilities', 'Transport', 'Entertainment', 'Other']);

  categories() {
    return this.availableCategories();
  }

  submitExpense() {
    if (!this.amount || !this.category || !this.date) return;
    const newExpense = {
      id: Date.now(),
      amount: this.amount,
      category: this.category,
      date: this.date,
      notes: this.notes
    };
    this.expenses.update(list => [newExpense, ...list]);
    this.amount = null;
    this.category = '';
    this.date = '';
    this.notes = '';
  }
  // Example expense structure
  readonly expenses = signal<{
    id: number;
    amount: number;
    category: string;
    date: string;
    notes?: string;
  }[]>([
    { id: 1, amount: 50, category: 'Food', date: '2025-09-10', notes: 'Groceries' },
    { id: 2, amount: 2000, category: 'Rent', date: '2025-09-01' },
    { id: 3, amount: 120, category: 'Utilities', date: '2025-09-05', notes: 'Electricity bill' }
  ]);

  // Filter by category
  filterByCategory(category: string) {
    return this.expenses().filter(e => e.category === category);
  }

  // Edit expense
  editExpense(id: number, updates: Partial<{ amount: number; category: string; date: string; notes?: string }>) {
    this.expenses.update(list =>
      list.map(e => e.id === id ? { ...e, ...updates } : e)
    );
  }

  // Delete expense
  deleteExpense(id: number) {
    this.expenses.update(list => list.filter(e => e.id !== id));
  }
}
