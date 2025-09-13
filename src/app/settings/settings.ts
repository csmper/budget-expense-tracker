
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss']
})

export class Settings {
  // Currency selection
  readonly currency = signal('USD');
  readonly availableCurrencies = signal(['USD', 'EUR', 'INR']);

  // Theme selection
  readonly theme = signal<'light' | 'dark'>('light');

  // Backup/export stub
  backupData() {
    // In a real app, trigger backup/export logic
    console.log('Backing up data...');
  }

  changeCurrency(newCurrency: string) {
    if (this.availableCurrencies().includes(newCurrency)) {
      this.currency.set(newCurrency);
    }
  }

  toggleTheme() {
    this.theme.set(this.theme() === 'light' ? 'dark' : 'light');
  }
}
