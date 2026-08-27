import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { ListadminComponent } from './listadmin/listadmin.component';
import { LoginComponent } from './login/login.component';
import { ListcandidatComponent } from './listcandidat/listcandidat.component';
import { ListcontactComponent } from './listcontact/listcontact.component';
import { ListoffreComponent } from './listoffre/listoffre.component';
import { AjouteroffreComponent } from './ajouteroffre/ajouteroffre.component';
import { AuthGuard } from './service/AuthGuard.service';
import { HomeComponent } from './home/home.component';
import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ProfileComponent } from './profile/profile.component';
import { ModifierprofileComponent } from './modifierprofile/modifierprofile.component';
import { LitpostulationsComponent } from './litpostulations/litpostulations.component';

const routes: Routes = [
  { path: 'ajouteradmin', component: AjouteradminComponent, canActivate: [AuthGuard] },
  { path: 'listadmin', component: ListadminComponent, canActivate: [AuthGuard] },
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'modifieradmin/:id', component: ModifieradminComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'listcandidat', component: ListcandidatComponent, canActivate: [AuthGuard] },
  { path: 'listoffre', component: ListoffreComponent, canActivate: [AuthGuard] },
  { path: 'ajouteroffre', component: AjouteroffreComponent, canActivate: [AuthGuard] },
  { path: 'listcontact', component: ListcontactComponent, canActivate: [AuthGuard] },
  { path: 'modifierprofile/:id', component: ModifierprofileComponent, canActivate: [AuthGuard] },
  { path: 'litpostulations', component: LitpostulationsComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
