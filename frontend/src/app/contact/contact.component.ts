import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private crudService: CrudService
  ) {
    this.contactForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
      ]),
      sujet: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      msg: new FormControl('', [
        Validators.required,
        Validators.minLength(10)
      ])
    });
  }

  get nom() { return this.contactForm.get('nom'); }
  get email() { return this.contactForm.get('email'); }
  get sujet() { return this.contactForm.get('sujet'); }
  get msg() { return this.contactForm.get('msg'); }

  sendMessage() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      Swal.fire({
        icon: 'warning',
        title: 'Formulaire incomplet',
        text: 'Veuillez remplir tous les champs obligatoires correctement.',
        showConfirmButton: true
      });
      return;
    }

    this.crudService.addContact(this.contactForm.value).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Message envoyé',
          text: 'Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.',
          timer: 2500,
          showConfirmButton: false
        });
        this.contactForm.reset();
      },
      error: (err) => {
        console.error('Erreur contact:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.',
          showConfirmButton: true
        });
      }
    });
  }
}
