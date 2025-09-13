
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { BudgetCategoryList } from './budget-category-list/budget-category-list';
import { ExpenseList } from './expense-list/expense-list';
import { Reports } from './reports/reports';
import { Notifications } from './notifications/notifications';
import { Settings } from './settings/settings';

export const routes: Routes = [
	{ path: '', component: Dashboard },
	{ path: 'dashboard', component: Dashboard },
	{ path: 'categories', component: BudgetCategoryList },
	{ path: 'expenses', component: ExpenseList },
	{ path: 'reports', component: Reports },
	{ path: 'notifications', component: Notifications },
	{ path: 'settings', component: Settings }
];
