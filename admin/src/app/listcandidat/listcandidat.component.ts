import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Candidat } from '../Entity/Candidat.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-listcandidat',
  templateUrl: './listcandidat.component.html',
  styleUrls: ['./listcandidat.component.css']
})
export class ListcandidatComponent implements OnInit {

  listeCandidat: Candidat[] = [];

  constructor(private service: CrudService) {}

  ngOnInit(): void {
    this.chargerCandidats();
  }

  chargerCandidats(): void {

    this.service.getCandidat().subscribe({

      next: (data: Candidat[]) => {
        this.listeCandidat = data;
      },

      error: (err) => {
        console.log(err);

        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les candidats'
        });

      }

    });

  }

  DeleteCandidat(candidat: Candidat): void {

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Supprimer ${candidat.nom} ${candidat.prenom} ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler'
    }).then((result) => {

      if (result.isConfirmed) {

        this.service.onDeleteCandidat(candidat.id).subscribe({

          next: () => {

            this.listeCandidat = this.listeCandidat.filter(
              c => c.id !== candidat.id
            );

            Swal.fire({
              icon: 'success',
              title: 'Supprimé',
              text: 'Le candidat a été supprimé.',
              timer: 2000,
              showConfirmButton: false
            });

          },

          error: () => {

            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Suppression impossible'
            });

          }

        });

      }

    });

  }

}