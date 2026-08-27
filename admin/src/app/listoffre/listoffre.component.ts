import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Offre } from '../Entity/Offre.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-listoffre',
  templateUrl: './listoffre.component.html',
  styleUrls: ['./listoffre.component.css']
})
export class ListoffreComponent implements OnInit {

  listeOffre: Offre[] = [];

  // Modal modifier
  showModal = false;
  offreEnCours: Offre = new Offre();
  connected: boolean;

  constructor(private service: CrudService) {}

  ngOnInit(): void {
    this.connected = this.service.isLoggedIn();
    this.chargerOffres();
  }

  chargerOffres(): void {
    this.service.getOffre().subscribe({
      next: (data: Offre[]) => { this.listeOffre = data; },
      error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de charger les offres' })
    });
  }

  // ── Modal ──────────────────────────────────────────────
  ouvrirModifier(offre: Offre): void {
    // copie pour ne pas modifier le tableau en direct
    this.offreEnCours = { ...offre };
    this.showModal = true;
  }

  fermerModal(): void {
    this.showModal = false;
  }

  sauvegarderOffre(): void {
    this.service.updateOffre(this.offreEnCours.id, this.offreEnCours).subscribe({
      next: (updated: Offre) => {
        // met à jour la ligne dans le tableau sans recharger
        const idx = this.listeOffre.findIndex(o => o.id === updated.id);
        if (idx !== -1) this.listeOffre[idx] = updated;
        this.fermerModal();
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1500, showConfirmButton: false });
      },
      error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Modification impossible' })
    });
  }

  // ── Image ──────────────────────────────────────────────
  onImgError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  fixImagePath(imagePath: string): string {
    if (!imagePath) return '';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('assets/uploads/')) {
      return imagePath.replace('assets/uploads/', 'assets/img/uploads/');
    }
    return imagePath;
  }

  // ── Suppression ────────────────────────────────────────
  DeleteOffre(offre: Offre): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Supprimer l'offre "${offre.title}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteOffre(offre.id).subscribe({
          next: () => {
            this.listeOffre = this.listeOffre.filter(o => o.id !== offre.id);
            Swal.fire({ icon: 'success', title: 'Supprimé', timer: 2000, showConfirmButton: false });
          },
          error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Suppression impossible' })
        });
      }
    });
  }

}
