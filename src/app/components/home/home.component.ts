import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  
constructor(private router: Router) {}

  logout() {
    // Clear token or session
    localStorage.removeItem('token');

    // Redirect to login page
    this.router.navigate(['/login']);
  }
}



