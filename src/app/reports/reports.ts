import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-reports',
  standalone: true,
  templateUrl: './reports.html',
  styleUrls: ['./reports.scss']
})

export class Reports {
  // Example report data
  readonly expenses = signal<{
    id: number;
    amount: number;
    category: string;
    date: string;
  }[]>([
    { id: 1, amount: 50, category: 'Food', date: '2025-09-10' },
    { id: 2, amount: 2000, category: 'Rent', date: '2025-09-01' },
    { id: 3, amount: 120, category: 'Utilities', date: '2025-09-05' }
  ]);

  // Monthly breakdown
  readonly monthlyBreakdown = computed(() => {
    const byMonth: Record<string, number> = {};
    for (const e of this.expenses()) {
      const month = e.date.slice(0, 7); // YYYY-MM
      byMonth[month] = (byMonth[month] || 0) + e.amount;
    }
    return byMonth;
  });

  // Month names
  protected readonly months = signal([
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]);

  // Export stub
  exportCSV() {
    // In a real app, convert expenses to CSV and trigger download
    console.log('Exporting CSV:', this.expenses());
  }
}
