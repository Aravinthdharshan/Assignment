import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  msg = '';

  constructor(private api: Api, private router: Router) {}

  login() {
    this.msg = '';
    this.api.login(this.email, this.password).subscribe({
      next: _ => {
        this.msg = 'Login successful';
        this.router.navigate(['/meeting']);
      },
      error: err => this.msg = err.error?.error || 'Login failed'
    });
  }
}
