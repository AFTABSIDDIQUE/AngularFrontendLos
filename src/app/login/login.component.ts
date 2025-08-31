import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  constructor(private authService: AuthService, private router:Router) {}

  login() {
    
    const payload = {
      userName: this.username,
      passwordHash: this.password
    };
    console.log('Login called', this.username, this.password);
    this.authService.login(payload).subscribe({
      
      next: (res) => {
        
        console.log('Login response:', res);
        if (res.token) {
          localStorage.setItem('token', res.token);

          console.log("logingsss")
          this.message = 'Login successful!';
          this.router.navigate(['/dashboard']);

        } else {
          this.message = 'Login failed: No token returned';
        }
      },
      error: () => {
        this.message = 'Invalid credentials';
      }
    });
  }
}
