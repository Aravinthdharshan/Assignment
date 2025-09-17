import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  name = '';
  email = '';
  address = '';
  password = '';
  repeat = '';
  msg = '';
  clients: any[] = [];
  loading = false;

  constructor(private api: Api, private router: Router) {}

  submit() {
    if (!this.name || !this.email || !this.address || !this.password || !this.repeat) {
      this.msg = '⚠️ Please fill all fields';
      return;
    }
    if (this.password !== this.repeat) {
      this.msg = '⚠️ Passwords do not match';
      return;
    }

    this.loading = true;
    this.msg = '';

    this.api.register({
      name: this.name,
      email: this.email,
      address: this.address,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res?.success) {
          this.msg = '✅ Client registered successfully';
          this.clearForm();
          this.refresh();

          // clear success message after 3s
          setTimeout(() => this.msg = '', 3000);
        } else {
          this.msg = res?.error || '❌ Registration failed';
        }
      },
      error: err => {
        this.loading = false;
        console.error('❌ Register error:', err);
        this.msg = err.error?.error || '❌ Registration failed';
      }
    });
  }

  clearForm() {
    this.name = '';
    this.email = '';
    this.address = '';
    this.password = '';
    this.repeat = '';
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  refresh() {
    this.api.listClients().subscribe({
      next: (rows: any) => this.clients = rows,
      error: err => console.error('❌ Failed to load clients:', err)
    });
  }
}
