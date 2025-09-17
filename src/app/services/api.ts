import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Api{
  base = '/api/users';
  tokenKey = 'jwt';

  constructor(private http: HttpClient) {}

  private authHeaders() {
    const token = localStorage.getItem(this.tokenKey) || '';
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  register(data: {name:string; email:string; address:string; password:string}): Observable<any> {
    return this.http.post(`${this.base}/register`, data);
  }

  login(email: string, password: string): Observable<any> {
  return this.http.post(`${this.base}/login`, { email, password }).pipe(
    tap((res: any) => localStorage.setItem(this.tokenKey, res.token))  // ✅ works now
  );
}

  createMeeting(payload: {topic:string; peopleCount:number; startTime:string}) {
    return this.http.post(`${this.base}/meetings`, payload, this.authHeaders());
  }

  listMeetings() {
    return this.http.get(`${this.base}/meetings`, this.authHeaders());
  }
   deleteMeeting(id: number): Observable<any> {
    return this.http.delete(this.base + `/meetings/${id}`, this.authHeaders());
  }

  listClients() {
    return this.http.get(`${this.base}/clients`);
  }

  logout() { localStorage.removeItem(this.tokenKey); }
}
