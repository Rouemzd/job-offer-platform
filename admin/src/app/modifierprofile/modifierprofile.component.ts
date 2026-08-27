import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Admin } from '../Entity/Admin.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifierprofile',
  templateUrl: './modifierprofile.component.html',
  styleUrls: ['./modifierprofile.component.css']
})
export class ModifierprofileComponent implements OnInit {

  id!: number;
  updateadminForm: FormGroup;
  adminDetails: any;
  isSuperAdmin: boolean = false;

  constructor(
    private fb: FormBuilder,
    private service: CrudService,
    private route: Router
  ) {
    this.updateadminForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(4), Validators.pattern("[a-zA-Z .'-]+")]],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mdp: [''],
      role: ['', Validators.required],
    });
  }

  get nom() { return this.updateadminForm.get('nom'); }
  get prenom() { return this.updateadminForm.get('prenom'); }
  get email() { return this.updateadminForm.get('email'); }
  get mdp() { return this.updateadminForm.get('mdp'); }
  get role() { return this.updateadminForm.get('role'); }

  ngOnInit(): void {
    const currentUser = this.service.userDetails();
    this.id = currentUser?.id;
    this.adminDetails = currentUser;

    const roleVal = currentUser?.role?.toLowerCase().trim();
    this.isSuperAdmin = (roleVal === 'superadmin' || roleVal === 'super admin');

    this.updateadminForm.patchValue({
      nom: currentUser?.nom || '',
      prenom: currentUser?.prenom || '',
      email: currentUser?.email || '',
      mdp: '',
      role: currentUser?.role || '',
    });

    if (!this.isSuperAdmin) {
      this.updateadminForm.get('role')?.disable();
    }

    if (this.id) {
      this.service.findAdminById(this.id).subscribe((admin) => {
        if (admin) {
          this.adminDetails = admin;
          this.updateadminForm.patchValue({
            nom: admin.nom,
            prenom: admin.prenom,
            email: admin.email,
            mdp: '',
            role: admin.role,
          });
        }
      });
    }
  }

  updateadmin(): void {
    if (this.updateadminForm.invalid) {
      Swal.fire({ icon: 'error', title: 'Erreur', text: 'Veuillez remplir correctement tous les champs.' });
      return;
    }

    const formData = this.updateadminForm.getRawValue();

    const motDePasse = (formData.mdp && formData.mdp.trim() !== '')
      ? formData.mdp
      : this.adminDetails?.mdp;

    const admin = new Admin(this.id, formData.nom, formData.prenom, formData.email, motDePasse, formData.role);

    this.service.updateAdmin(this.id, admin).subscribe({
      next: (res: any) => {
        if (res?.token) {
          localStorage.setItem('myToken', res.token);
        }
        Swal.fire({ icon: 'success', title: 'Succès', text: 'Profil modifié avec succès !' });
        this.route.navigate(['/profile']);
      },
      error: () => {
        Swal.fire({ icon: 'error', title: 'Erreur', text: 'Échec de la mise à jour du profil.' });
      }
    });
  }
}
