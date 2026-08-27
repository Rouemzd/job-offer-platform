import { Component, OnInit } from '@angular/core';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  nbrOffres: number = 0;
  nbrCandidats: number = 0;
  nbrCandidatures: number = 0;

  constructor(private crudService: CrudService) {}

  ngOnInit(): void {
    this.crudService.getOffres().subscribe(data => this.nbrOffres = data.length);
    this.crudService.getCandidats().subscribe(data => this.nbrCandidats = data.length);
    this.crudService.getPostulations().subscribe(data => this.nbrCandidatures = data.length);
  }
}
