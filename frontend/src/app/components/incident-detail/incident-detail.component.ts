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
  styles: [`
    .container { max-width: 800px; margin: 0 auto; font-family: Arial, sans-serif; }
    button { padding: 8px 12px; background: #007bff; color: white; border: none; cursor: pointer; border-radius: 4px; }
    button:hover { background: #0056b3; }
    h2 { color: #1F4E79; margin-top: 20px; }
    h3 { color: #1F4E79; margin-top: 20px; }
    hr { margin: 30px 0; border: none; border-top: 1px solid #ddd; }
    label { display: block; margin-top: 12px; font-weight: bold; }
    input, textarea { width: 100%; padding: 8px; margin-top: 4px; border: 1px solid #ccc; border-radius: 4px; font-family: Arial, sans-serif; }
    textarea { resize: vertical; }
    .error { color: #d32f2f; background: #ffebee; padding: 12px; border-radius: 4px; margin: 12px 0; }
    .success { color: #388e3c; background: #e8f5e9; padding: 12px; border-radius: 4px; margin: 12px 0; }
    .notes-list { margin-top: 20px; }
    .note-item { background: #f5f5f5; padding: 12px; border-radius: 4px; margin-bottom: 12px; border-left: 4px solid #1F4E79; }
    .note-item p { margin: 4px 0; }
    .note-item p:first-child { color: #666; font-size: 0.9em; }
    .empty-state { color: #999; font-style: italic; padding: 12px; text-align: center; }
  `],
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
  ) {
    // Recover the incident passed from the list view via router state
    const nav = this.router.getCurrentNavigation();
    this.incidente = nav?.extras?.state?.['incidente'] ?? null;
  }

  ngOnInit(): void {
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
