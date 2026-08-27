import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { ListadminComponent } from './listadmin/listadmin.component';
import { LoginComponent } from './login/login.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { ListoffreComponent } from './listoffre/listoffre.component';
import { AjouteroffreComponent } from './ajouteroffre/ajouteroffre.component';
import { ListcontactComponent } from './listcontact/listcontact.component';
import { ListcandidatComponent } from './listcandidat/listcandidat.component';

import { HeaderComponent } from './header/header.component';
import { MenuComponent } from './menu/menu.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';

import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ProfileComponent } from './profile/profile.component';
import { ModifierprofileComponent } from './modifierprofile/modifierprofile.component';

import { LitpostulationsComponent } from './litpostulations/litpostulations.component';

@NgModule({
  declarations: [
    AppComponent,
    AjouteradminComponent,
    ListadminComponent,
    LoginComponent,
    ListoffreComponent,
    AjouteroffreComponent,
    ListcontactComponent,
    ListcandidatComponent,
    HeaderComponent,
    MenuComponent,
    FooterComponent,
    HomeComponent,
    ModifieradminComponent,
    ProfileComponent,
    ModifierprofileComponent,
    LitpostulationsComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],

  providers: [],

  bootstrap: [AppComponent]
})
export class AppModule { }