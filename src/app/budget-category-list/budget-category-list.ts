
import { Component, signal } from '@angular/core';

@Component({
	selector: 'app-budget-category-list',
	standalone: true,
	templateUrl: './budget-category-list.html',
	styleUrls: ['./budget-category-list.scss']
})

export class BudgetCategoryList {
	// Example category structure
	readonly categories = signal<{
		id: number;
		name: string;
		limit: number;
	}[]>([
		{ id: 1, name: 'Food', limit: 800 },
		{ id: 2, name: 'Rent', limit: 2000 },
		{ id: 3, name: 'Utilities', limit: 400 }
	]);

	addCategory(name: string, limit: number) {
		const nextId = Math.max(0, ...this.categories().map(c => c.id)) + 1;
		this.categories.update(list => [
			...list,
			{ id: nextId, name, limit }
		]);
	}

	editCategory(id: number, name: string, limit: number) {
		this.categories.update(list =>
			list.map(c => c.id === id ? { ...c, name, limit } : c)
		);
	}

	deleteCategory(id: number) {
		this.categories.update(list => list.filter(c => c.id !== id));
	}
}
