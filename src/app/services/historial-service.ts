import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Historial }     from '../models/historial';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HistorialService {
  private baseUrl = environment.apiUrl;
  private apiUrl = this.baseUrl +'/historial';

  constructor(private http: HttpClient) { }

  getHistorials(page?: number, limit?: number, search?: string): Observable<any> {
    let params = new HttpParams();
    if (page) params = params.set('page', page.toString());
    if (limit) params = params.set('limit', limit.toString());
    if (search) params = params.set('search', search); //ayuda ia

    return this.http.get<any>(this.apiUrl, { params });
  }

  getHistorial(id: string): Observable<Historial> {
    return this.http.get<Historial>(`${this.apiUrl}/${id}`);
  }

  createHistorial(historial: Historial): Observable<Historial> {
    return this.http.post<Historial>(this.apiUrl, historial);
  }

  updateHistorial(id: string, historial: Historial): Observable<Historial> {
    return this.http.patch<Historial>(`${this.apiUrl}/${id}`, historial);
  }

  deleteUniversidad(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
