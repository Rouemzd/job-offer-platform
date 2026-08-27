import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Contact } from '../Entity/Contact.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-listcontact',
  templateUrl: './listcontact.component.html',
  styleUrls: ['./listcontact.component.css']
})
export class ListcontactComponent implements OnInit {

  listeContact: Contact[] = [];

  constructor(private service: CrudService) {}

  ngOnInit(): void {
    this.chargerContacts();
  }

  chargerContacts(): void {
    this.service.getContact().subscribe({
      next: (data: Contact[]) => {
        this.listeContact = data;
      },
      error: (err) => {
        console.log(err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les contacts'
        });
      }
    });
  }

  DeleteContact(contact: Contact): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Supprimer le contact "${contact.nom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteContact(contact.id).subscribe({
          next: () => {
            this.listeContact = this.listeContact.filter(c => c.id !== contact.id);
            Swal.fire({
              icon: 'success',
              title: 'Supprimé',
              text: 'Le contact a été supprimé.',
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
