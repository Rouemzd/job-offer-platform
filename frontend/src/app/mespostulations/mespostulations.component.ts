import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
@Component({
  selector: 'app-mespostulations',
  templateUrl: './mespostulations.component.html',
  styleUrls: ['./mespostulations.component.css']
})
export class MespostulationsComponent {
listepostulation:any=[]
  constructor(private service:CrudService , private router : Router) { }
  
  ngOnInit(): void {
    this.service.getAllPostulationbyCandidatId().subscribe((data:any)=>{
      console.log(data)
      this.listepostulation=data;
    })
  }
}
