import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../services/auth.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,   
    MatIconModule,
    SidebarComponent    
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userName: string = '';
  profilePicUrl: string = '';
  isSidebarOpen: boolean = false;

  constructor(private authService: AuthService, private router: Router) {
    // random avatar image
    this.profilePicUrl = 'https://robohash.org/' + Math.floor(Math.random() * 100000);
  }

  ngOnInit() {
    const userId = this.authService.getUserIdFromToken();
    if (userId) {
      this.authService.getUserById(userId).subscribe({
        next: (res) => {
          this.userName = res.userName;
        },
        error: () => {
          this.userName = 'Guest';
        }
      });
    } else {
      this.router.navigate(['/login']);
    }
  }

  
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
