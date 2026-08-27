import { Component, OnInit } from '@angular/core';
import { CrudService } from '../service/crud.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-litpostulations',
  templateUrl: './litpostulations.component.html',
  styleUrls: ['./litpostulations.component.css']
})
export class LitpostulationsComponent implements OnInit {

  listePostulation: any[] = [];

  constructor(private service: CrudService) {}

  ngOnInit(): void {
    this.chargerPostulations();
  }

  chargerPostulations(): void {
    this.service.getPostulation().subscribe({
      next: (data: any[]) => { this.listePostulation = data; },
      error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de charger les postulations' })
    });
  }

  deletePostulation(id: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Supprimer cette postulation ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.deletePostulation(id).subscribe({
          next: () => {
            this.listePostulation = this.listePostulation.filter(p => p.id !== id);
            Swal.fire({ icon: 'success', title: 'Supprimée', timer: 1500, showConfirmButton: false });
          },
          error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Suppression impossible' })
        });
      }
    });
  }
}
