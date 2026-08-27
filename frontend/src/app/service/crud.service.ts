import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  helper = new JwtHelperService();
  apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  addCandidat(candidat: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/candidat', candidat);
  }

  loginCandidat(candidat: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/candidat/login', candidat);
  }

  addContact(contact: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + '/contact', contact);
  }

  getOffres(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/offre');
  }

  getCandidats(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/candidat');
  }

  getPostulations(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/postulation');
  }

  postuler(candidatId: number, offreId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/postulation/${candidatId}/${offreId}`, {});
  }

  getPostulationsByCandidat(candidatId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/postulation/candidat/${candidatId}`);
  }

userDetails() {
  let token: any = localStorage.getItem('myTokencandidat');
  let decodeToken = this.helper.decodeToken(token);
  return decodeToken.data;
}
  isLoggedIn() {
    let token = localStorage.getItem('myTokencandidat');

    if (token) {
      return true;
    } else {
      return false;
    }
  }
  
 addpostulation(candidatId: number, offreId: number, formData: FormData): Observable<any> {

  return this.http.post<any>(
    `${this.apiUrl}/postulation/${candidatId}/${offreId}`,
    formData
  );

}
  getAllPostulationbyCandidatId(){
    return this.http.get<any>( "http://localhost:8081/api/postulation/get-all-by-id-Candidat/"+this.userDetails()?.id);

  }

}