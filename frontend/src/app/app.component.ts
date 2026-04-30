import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header>
      <h1>AlertaCloud CAD — Ejercicio Técnico</h1>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [`
    header { background: #1F4E79; color: white; padding: 12px 24px; }
    header h1 { margin: 0; font-size: 18px; }
    main { padding: 24px; }
  `],
})
export class AppComponent {}
