import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../Entity/Admin.Entity';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  helper = new JwtHelperService();
  apiUrl = 'http://localhost:8081/api';
  loginurl = 'http://localhost:8081/api/admin/login';

  constructor(private http: HttpClient) {}

  addadmin(admin: Admin) {
    return this.http.post<any>(this.apiUrl + '/admin', admin);
  }

  getAdmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiUrl + '/admin');
  }

  onDeleteAdmin(id: number) {
    const url = `${this.apiUrl + '/admin'}/${id}`;
    return this.http.delete(url);
  }

  // ================= CANDIDAT =================

  addCandidat(candidat: any) {
    return this.http.post<any>(this.apiUrl + '/candidat', candidat);
  }

  getCandidat(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/candidat');
  }

  onDeleteCandidat(id: number) {
    const url = `${this.apiUrl + '/candidat'}/${id}`;
    return this.http.delete(url);
  }

  // ================= OFFRE =================

  addOffre(offre: any) {
    return this.http.post<any>(this.apiUrl + '/offre', offre);
  }

  getOffre(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/offre');
  }

  onDeleteOffre(id: number) {
    const url = `${this.apiUrl + '/offre'}/${id}`;
    return this.http.delete(url);
  }

  updateOffre(id: number, offre: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/offre/${id}`, offre);
  }

  // ================= POSTULATION =================

  getPostulation(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/postulation');
  }

  deletePostulation(id: number) {
    return this.http.delete(this.apiUrl + '/postulation/' + id);
  }

  // ================= CONTACT =================

  getContact(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/contact');
  }

  onDeleteContact(id: number) {
    const url = `${this.apiUrl + '/contact'}/${id}`;
    return this.http.delete(url);
  }

  // ================= AUTH =================

  loginAdmin(admin: Admin) {
    return this.http.post<any>(this.loginurl, admin);
  }

isLoggedIn() {
    let token = localStorage.getItem('myToken');

    if (token) {
      return true;
    } else {
      return false;
    }
    }

  userDetails() {
    let token: any = localStorage.getItem('myToken');
    let decodeToken = this.helper.decodeToken(token);
    return decodeToken.data;
  }

  updateAdmin(id: number, admin: Admin) {
    const url = `${this.apiUrl + '/admin'}/${id}`;
    return this.http.put<any>(url, admin);
  }

  findAdminById(id: number): Observable<Admin> {
    const url = `${this.apiUrl + '/admin'}/${id}`;
    return this.http.get<Admin>(url);
  }

  addoffre(adminId: number, request: FormData) {
    return this.http.post(`${this.apiUrl}/offre/admin/${adminId}`, request);
  }
}
