import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import Swal from 'sweetalert2';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-postulation',
  templateUrl: './postulation.component.html',
  styleUrls: ['./postulation.component.css']
})
export class PostulationComponent implements OnInit {
user: any;
  userFile: File | null = null;

  offreId: any;

  imgURL: any;
  imagePath: any;

  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.user = localStorage.getItem('myTokencandidat');

    this.offreId = this.rout.snapshot.params['id'];

    console.log('Offre ID :', this.offreId);
    console.log('User info :', this.service.userDetails());
  }


  // ==========================================
  // Sélection du CV
  // ==========================================

  OnSelectFile(event: any): void {

    if (event.target.files && event.target.files.length > 0) {

      const file: File = event.target.files[0];

      console.log('CV sélectionné :', file);

      // Types autorisés
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];

      if (!allowedTypes.includes(file.type)) {

        Swal.fire({
          icon: 'error',
          title: 'Fichier invalide',
          text: 'Veuillez sélectionner un fichier PDF, DOC ou DOCX.',
          confirmButtonText: 'OK'
        });

        this.userFile = null;
        return;
      }


      // Taille maximale : 5 MB
      const maxSize = 5 * 1024 * 1024;

      if (file.size > maxSize) {

        Swal.fire({
          icon: 'error',
          title: 'Fichier trop volumineux',
          text: 'La taille du CV ne doit pas dépasser 5 MB.',
          confirmButtonText: 'OK'
        });

        this.userFile = null;
        return;
      }


      // Enregistrer le fichier
      this.userFile = file;

      this.imagePath = file;


      // Message succès
      Swal.fire({
        icon: 'success',
        title: 'CV sélectionné',
        text: `Le fichier ${file.name} a été sélectionné avec succès.`,
        confirmButtonText: 'OK'
      });

    }
  }


  // ==========================================
  // Ajouter une postulation
  // ==========================================

  postulation(): void {

    // Vérifier si le CV existe
    if (!this.userFile) {

      Swal.fire({
        icon: 'warning',
        title: 'CV manquant',
        text: 'Veuillez sélectionner votre CV avant de postuler.',
        confirmButtonText: 'OK'
      });

      return;
    }


    // Récupérer le user connecté
    const userInfo = this.service.userDetails();


    // Vérifier utilisateur
    if (!userInfo || !userInfo.id) {

      Swal.fire({
        icon: 'warning',
        title: 'Connexion requise',
        text: 'Vous devez être connecté pour postuler.',
        confirmButtonText: 'Se connecter'
      }).then(() => {

        this.router.navigate(['/login']);

      });

      return;
    }


    // Vérifier offre
    if (!this.offreId) {

      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'L\'offre est introuvable.',
        confirmButtonText: 'OK'
      });

      return;
    }


    // ==========================================
    // Confirmation avant postulation
    // ==========================================

    Swal.fire({
      title: 'Confirmer votre candidature ?',
      text: 'Voulez-vous vraiment postuler à cette offre ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, postuler',
      cancelButtonText: 'Annuler'
    }).then((result) => {

      if (result.isConfirmed) {

        this.envoyerPostulation(
          userInfo.id,
          this.offreId,
          this.userFile!
        );

      }

    });

  }


  // ==========================================
  // Envoyer la postulation au backend
  // ==========================================

  envoyerPostulation(
    candidatId: any,
    offreId: any,
    file: File
  ): void {


    // Loading
    Swal.fire({
      title: 'Envoi en cours...',
      text: 'Votre CV est en cours de téléchargement.',
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });


    // ==========================================
    // FormData
    // ==========================================

    const formData = new FormData();

    formData.append(
      'candidatId',
      candidatId.toString()
    );

    formData.append(
      'offreId',
      offreId.toString()
    );

    formData.append(
      'cv',
      file,
      file.name
    );


    console.log('========== POSTULATION ==========');
    console.log('Candidat ID :', candidatId);
    console.log('Offre ID :', offreId);
    console.log('CV :', file.name);


    // ==========================================
    // Appel API
    // ==========================================

this.service.addpostulation(candidatId, offreId, formData).subscribe({
      next: (data) => {

        console.log('Postulation ajoutée :', data);

        Swal.fire({
          icon: 'success',
          title: 'Félicitations !',
          text: 'Votre candidature a été envoyée avec succès.',
          confirmButtonText: 'Voir mes postulations'
        }).then(() => {

          this.router.navigate(['/mespostulations']).then(() => { window.location.reload(); });

        });

      },


      error: (err) => {

        console.error('Erreur :', err);

        let errorMessage = "Une erreur s'est produite lors de l'ajout de votre candidature.";


        // Récupérer le message envoyé par Spring Boot
        if (err.error) {

          if (typeof err.error === 'string') {

            errorMessage = err.error;

          } else if (err.error.message) {

            errorMessage = err.error.message;

          }

        }


        Swal.fire({
          icon: 'error',
          title: 'Échec de la candidature',
          text: errorMessage,
          confirmButtonText: 'OK'
        });

      }

    });

  }
}