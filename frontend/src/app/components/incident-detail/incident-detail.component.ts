import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IncidenteDTO } from '../../models/incidente.model';
import { IncidenteService } from '../../services/incidente.service';

@Component({
  selector: 'app-incident-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-detail.component.html',
})
export class IncidentDetailComponent implements OnInit {

  incidente: IncidenteDTO | null = null;

  // Form fields for adding a note
  nuevaNota = '';
  creadoPor = 'operador01';
  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(
    private router: Router,
    private incidenteService: IncidenteService,
  ) {}

  ngOnInit(): void {
    // Recover the incident passed from the list view via router state
    const nav = this.router.getCurrentNavigation();
    this.incidente = nav?.extras?.state?.['incidente'] ?? null;

    if (!this.incidente) {
      // Fallback if navigated directly (e.g., after page refresh)
      this.router.navigate(['/']);
    }
  }

  agregarNota(): void {
    if (!this.nuevaNota.trim()) {
      this.errorMessage = 'La nota no puede estar vacía.';
      return;
    }
    if (!this.incidente) return;

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.incidenteService.agregarNota({
      uuid: this.incidente.uuid,
      idOrganizacion: this.incidente.idOrganizacion,
      nota: this.nuevaNota,
      creadoPor: this.creadoPor,
    }).subscribe({
      next: (updated) => {
        this.incidente = updated;
        this.nuevaNota = '';
        this.successMessage = 'Nota agregada correctamente.';
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = `Error al agregar nota: ${err.status} ${err.statusText}`;
        this.loading = false;
      },
    });
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}
