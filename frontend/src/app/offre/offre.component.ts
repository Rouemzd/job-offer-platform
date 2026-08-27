import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-offre',
  templateUrl: './offre.component.html',
  styleUrls: ['./offre.component.css']
})
export class OffreComponent implements OnInit {

  offres: any[] = [];

  constructor(private crudService: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.crudService.getOffres().subscribe({
      next: (data) => this.offres = data,
      error: (err) => console.error('Erreur chargement offres', err)
    });
  }

  get isLoggedIn(): boolean {
    return this.crudService.isLoggedIn();
  }

  
}
