import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  connected: boolean | undefined;
  userDetails: any;

  constructor(private service: CrudService, private router: Router) {
  }

  ngOnInit(): void {
    this.connected = this.service.isLoggedIn();

    if (this.connected) {
      this.userDetails = this.service.userDetails();
    }
  }

  logout() {

    localStorage.clear();
    sessionStorage.clear();

    this.router.navigate(['/']).then(() => {

      window.location.reload();

      setTimeout(() => {
        alert('Vous avez été déconnecté avec succès');
      }, 100);

    });
  }
}