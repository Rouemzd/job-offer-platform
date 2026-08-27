import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { OffreComponent } from './offre/offre.component';
import { PostulationComponent } from './postulation/postulation.component';
import { MespostulationsComponent } from './mespostulations/mespostulations.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {path: 'about', component: AboutComponent},
  {path:'contact',component:ContactComponent},
  {path:'home',component: HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},
  {path:'offre',component:OffreComponent},
  {path:'postulation/:id',component:PostulationComponent},
  {path:'mespostulations',component:MespostulationsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
  

