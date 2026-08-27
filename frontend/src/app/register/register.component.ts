import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private crudService: CrudService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      prenom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
      ]),
      mdp: new FormControl('', [
        Validators.required,
        Validators.minLength(6)
      ]),
      tlf: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9+\\s()-]{8,15}$')
      ]),
      address: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ])
    });
  }

  get nom() { return this.registerForm.get('nom'); }
  get prenom() { return this.registerForm.get('prenom'); }
  get email() { return this.registerForm.get('email'); }
  get mdp() { return this.registerForm.get('mdp'); }
  get tlf() { return this.registerForm.get('tlf'); }
  get address() { return this.registerForm.get('address'); }

  getErrorMessage(control: any, fieldName: string): string {
    if (control.hasError('required')) {
      return `Le champ ${fieldName} est obligatoire`;
    }
    if (control.hasError('minlength')) {
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    }
    if (control.hasError('pattern')) {
      switch (fieldName) {
        case 'nom':
        case 'prenom':
          return 'Seuls les caractères alphabétiques sont autorisés';
        case 'email':
          return 'Adresse email invalide';
        case 'tlf':
          return 'Numéro de téléphone invalide';
        default:
          return 'Format invalide';
      }
    }
    return '';
  }

  addNewCandidat() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      const firstInvalid = Object.keys(this.registerForm.controls).find(
        key => this.registerForm.get(key)?.invalid
      );
      if (firstInvalid) {
        const control = this.registerForm.get(firstInvalid);
        Swal.fire({
          icon: 'error',
          title: 'Champ invalide',
          text: this.getErrorMessage(control, firstInvalid)
        });
      }
      return;
    }

    const data = this.registerForm.value;

    this.crudService.addCandidat(data).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Inscription réussie',
          text: 'Votre compte a été créé avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/login']);
        });
      },
      error: (err) => {
        console.error(err);
        const message = err?.error?.message || 'Une erreur s\'est produite lors de l\'inscription';
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: message
        });
      }
    });
  }
}
