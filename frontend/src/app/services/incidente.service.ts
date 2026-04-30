import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  FormConsultaIncidente,
  FormNota,
  IncidenteDTO,
  PrefolioDTO,
} from '../models/incidente.model';

@Injectable({ providedIn: 'root' })
export class IncidenteService {

  private readonly API_URL = 'http://localhost:8080/incidentes';

  constructor(private http: HttpClient) {}

  /**
   * Queries an incident by UUID and organisation ID.
   */
  consultarIncidente(form: FormConsultaIncidente): Observable<IncidenteDTO> {
    return this.http.get<IncidenteDTO>(`${this.API_URL}/consultar`);
  }

  /**
   * Adds a note to an existing incident.
   * This method is correct — the candidate should use it as a reference.
   */
  agregarNota(form: FormNota): Observable<IncidenteDTO> {
    return this.http.post<IncidenteDTO>(`${this.API_URL}/notas`, form);
  }
}
