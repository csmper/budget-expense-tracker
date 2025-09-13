
import { Component, signal, computed } from '@angular/core';

@Component({
	selector: 'app-dashboard',
	standalone: true,
	templateUrl: './dashboard.html',
	styleUrls: ['./dashboard.scss']
})

export class Dashboard {
	// Example summary signals
	readonly totalBudget = signal(5000);
	readonly totalExpenses = signal(3200);
	readonly remainingBalance = computed(() =>
		this.totalBudget() - this.totalExpenses()
	);

	// Example chart data (could be used for pie/bar chart)
	readonly chartData = computed(() => [
		{ label: 'Budget', value: this.totalBudget() },
		{ label: 'Expenses', value: this.totalExpenses() },
		{ label: 'Remaining', value: this.remainingBalance() }
	]);
}
