import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-ajouteroffre',
  templateUrl: './ajouteroffre.component.html',
  styleUrls: ['./ajouteroffre.component.css']
})
export class AjouteroffreComponent implements OnInit {

  offreForm: FormGroup;
  selectedFile: File | null = null;
  isLoading = false;
  imageError = false;

  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.offreForm = this.fb.group({

      title: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),

      description: new FormControl('', [
        Validators.required,
        Validators.minLength(10)
      ]),

      experience: new FormControl('', [
        Validators.required
      ]),

      salaire: new FormControl('', [
        Validators.required
      ]),

      address: new FormControl('', [
        Validators.required
      ]),

      nomsocite: new FormControl('', [
        Validators.required
      ]),

      datedebut: new FormControl('', [
        Validators.required
      ]),

      datefin: new FormControl('', [
        Validators.required
      ])
    });
  }

  ngOnInit(): void {

    if (!this.services.isLoggedIn()) {
      this.router.navigate(['']);
    }
  }

  onFileSelected(event: any): void {

    const file = event.target.files?.[0];

    if (file) {
      this.selectedFile = file;
      this.imageError = false;
    } else {
      this.selectedFile = null;
      this.imageError = true;
    }
  }

  addNewOffre(): void {

    // Vérification du formulaire
    if (this.offreForm.invalid) {

      this.offreForm.markAllAsTouched();

      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Veuillez remplir tous les champs obligatoires.'
      });

      return;
    }

    // Vérification de l'image
    if (!this.selectedFile) {

      this.imageError = true;

      Swal.fire({
        icon: 'error',
        title: 'Image obligatoire',
        text: 'Veuillez sélectionner une image pour l’offre.'
      });

      return;
    }

    this.isLoading = true;

    // Création du FormData
    const formData = new FormData();

    formData.append('title', this.offreForm.get('title')?.value);
    formData.append('image', this.selectedFile);
    formData.append('description', this.offreForm.get('description')?.value);
    formData.append('experience', this.offreForm.get('experience')?.value);
    formData.append('salaire', this.offreForm.get('salaire')?.value);
    formData.append('address', this.offreForm.get('address')?.value);
    formData.append('nomsocite', this.offreForm.get('nomsocite')?.value);
    formData.append('datedebut', this.offreForm.get('datedebut')?.value);
    formData.append('datefin', this.offreForm.get('datefin')?.value);

    // Debug temporaire
    console.log('Données envoyées :');

    formData.forEach((value, key) => {
      console.log(key, value);
    });
// Envoi au backend
// Envoi au backend
const adminId = 11;

this.services.addoffre(adminId, formData).subscribe({

  next: (createdOffre: any) => {

    this.isLoading = false;

    this.offreForm.reset();
    this.selectedFile = null;
    this.imageError = false;

    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }

    Swal.fire({
      icon: 'success',
      title: 'Offre enregistrée !',
      text: 'L’offre a été ajoutée avec succès.',
      confirmButtonText: 'Voir les offres',
      confirmButtonColor: '#4CAF50'
    }).then(() => {
      this.router.navigate(['/listoffre']).then(() => {
        window.location.reload();
      });
    });

  },

  error: (err) => {

    this.isLoading = false;

    console.error('Erreur ajout offre :', err);
    console.error('Status :', err.status);
    console.error('Erreur backend :', err.error);

    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: err?.error?.message || err?.error || 'Une erreur s’est produite.'
    });

  }

});
}}