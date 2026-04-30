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
    this.router.navigate(['/detail'], { state: { incidente } });
  }
}
