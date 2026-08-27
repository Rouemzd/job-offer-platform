import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  userDetails: any = null;
  isLoggedIn = false;

  constructor(
    private service: CrudService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = this.service.isLoggedIn();
    if (this.isLoggedIn) {
      this.userDetails = this.service.userDetails();
    }
  }

  logout(): void {
    localStorage.clear();
    sessionStorage.clear();
    this.isLoggedIn = false;
    this.userDetails = null;
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }
}
