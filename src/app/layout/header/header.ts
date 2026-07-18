import { Component, afterNextRender  } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
 fechaActual = new Date();

  usuarioNombre = 'Usuario';
  usuarioRol = 'Sin rol';
  usuarioIniciales = 'US';

  constructor() {
    afterNextRender(() => {
      this.usuarioNombre =
        localStorage.getItem('usuarioNombre') ?? 'Usuario';

      this.usuarioRol =
        localStorage.getItem('usuarioRol') ?? 'Sin rol';

      this.usuarioIniciales =
        localStorage.getItem('usuarioIniciales') ?? 'US';
    });
  }

  get saludo(): string {
    const hora = this.fechaActual.getHours();

    if (hora < 12) {
      return 'Buenos días';
    }

    if (hora < 18) {
      return 'Buenas tardes';
    }

    return 'Buenas noches';
  }
}
