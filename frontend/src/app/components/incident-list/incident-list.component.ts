import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IncidenteDTO } from '../../models/incidente.model';
import { IncidenteService } from '../../services/incidente.service';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-list.component.html',
  styles: [`
    .container { max-width: 800px; margin: 0 auto; font-family: Arial, sans-serif; }
    h2 { color: #1F4E79; }
    .search-form { background: #f9f9f9; padding: 20px; border-radius: 4px; margin-bottom: 20px; }
    .search-form label { display: block; margin-top: 12px; font-weight: bold; }
    .search-form input { width: 100%; padding: 8px; margin-top: 4px; border: 1px solid #ccc; border-radius: 4px; }
    .search-form button { width: 100%; padding: 10px; margin-top: 12px; background: #1F4E79; color: white; border: none; cursor: pointer; border-radius: 4px; font-weight: bold; }
    .search-form button:hover { background: #163a56; }
    .search-form button:disabled { background: #ccc; cursor: not-allowed; }
    .error { color: #d32f2f; background: #ffebee; padding: 12px; border-radius: 4px; margin: 12px 0; }
    .incident-card { background: white; border: 1px solid #ddd; border-radius: 4px; padding: 20px; margin-top: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .incident-card h3 { color: #1F4E79; margin-top: 0; }
    .incident-card p { margin: 8px 0; }
    .incident-card button { background: #1F4E79; color: white; border: none; cursor: pointer; border-radius: 4px; padding: 8px 12px; margin-top: 12px; }
    .incident-card button:hover { background: #163a56; }
  `],
})
export class IncidentListComponent implements OnInit {

  uuid = '';
  idOrganizacion = '';
  incidente: IncidenteDTO | null = null;
  errorMessage = '';
  loading = false;

  constructor(
    private incidenteService: IncidenteService,
    private router: Router,
  ) {}

  ngOnInit(): void {}

  buscar(): void {
    if (!this.uuid || !this.idOrganizacion) {
      this.errorMessage = 'Por favor ingresa UUID e ID de organización.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.incidente = null;

    this.incidenteService.consultarIncidente({
      uuid: this.uuid,
      idOrganizacion: this.idOrganizacion,
    }).subscribe({
      next: (data) => {
        this.incidente = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = `Error al consultar: ${err.status} ${err.statusText}`;
        this.loading = false;
      },
    });
  }

  verDetalle(incidente: IncidenteDTO): void {
    this.router.navigate(['/detalle'], { state: { incidente } });
  }
}
