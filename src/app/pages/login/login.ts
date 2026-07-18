import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  usuario = '';
  contrasena = '';
  mostrarContrasena = false;
  error = '';

  constructor(private router: Router) { }

  iniciarSesion(): void {
    if (!this.usuario.trim() || !this.contrasena.trim()) {
      this.error = 'Ingrese el usuario y la contraseña.';
      return;
    }

    if (this.usuario === 'recepcion' && this.contrasena === '1234') {
      localStorage.setItem('usuarioNombre', 'Recepcionista');
      localStorage.setItem('usuarioRol', 'Recepción');
      localStorage.setItem('usuarioIniciales', 'RC');

      this.error = '';
      this.router.navigate(['/dashboard']);
      return;
    }

    if (this.usuario === 'medico' && this.contrasena === '1234') {
      localStorage.setItem('usuarioNombre', 'Dr. Gabriel Torres');
      localStorage.setItem('usuarioRol', 'Médico');
      localStorage.setItem('usuarioIniciales', 'GT');

      this.error = '';
      this.router.navigate(['/dashboard']);
      return;
    }

    if (this.usuario === 'admin' && this.contrasena === 'admin123') {
      localStorage.setItem('usuarioNombre', 'Administrador');
      localStorage.setItem('usuarioRol', 'Administrador');
      localStorage.setItem('usuarioIniciales', 'AD');

      this.error = '';
      this.router.navigate(['/dashboard']);
      return;
    }

    this.error = 'Las credenciales ingresadas no son correctas.';
  }
}
