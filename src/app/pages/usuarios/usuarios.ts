import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface UsuarioSistema {
  id: number;
  nombre: string;
  correo: string;
  usuario: string;
  rol: 'Administrador' | 'Médico' | 'Recepción';
  estado: 'Activo' | 'Inactivo';
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios {
  busqueda = '';
  mostrarFormulario = false;
  mensaje = '';

  usuarios: UsuarioSistema[] = [
    {
      id: 1,
      nombre: 'Administrador General',
      correo: 'admin@sangabriel.com',
      usuario: 'admin',
      rol: 'Administrador',
      estado: 'Activo'
    },
    {
      id: 2,
      nombre: 'Gabriel Torres',
      correo: 'gabriel@sangabriel.com',
      usuario: 'medico',
      rol: 'Médico',
      estado: 'Activo'
    },
    {
      id: 3,
      nombre: 'Andrea López',
      correo: 'andrea@sangabriel.com',
      usuario: 'alopez',
      rol: 'Médico',
      estado: 'Activo'
    },
    {
      id: 4,
      nombre: 'Rosa Cabrera',
      correo: 'recepcion@sangabriel.com',
      usuario: 'recepcion',
      rol: 'Recepción',
      estado: 'Activo'
    }
  ];

  nuevoUsuario = {
    nombre: '',
    correo: '',
    usuario: '',
    contrasena: '',
    rol: ''
  };

  get usuariosFiltrados(): UsuarioSistema[] {
    const termino = this.busqueda.toLowerCase().trim();

    if (!termino) {
      return this.usuarios;
    }

    return this.usuarios.filter((usuario) =>
      `${usuario.nombre} ${usuario.correo} ${usuario.usuario} ${usuario.rol}`
        .toLowerCase()
        .includes(termino)
    );
  }

  guardarUsuario(): void {
    if (
      !this.nuevoUsuario.nombre ||
      !this.nuevoUsuario.usuario ||
      !this.nuevoUsuario.rol
    ) {
      this.mensaje = 'Complete los campos obligatorios.';
      return;
    }

    this.usuarios.push({
      id: this.usuarios.length + 1,
      nombre: this.nuevoUsuario.nombre,
      correo: this.nuevoUsuario.correo,
      usuario: this.nuevoUsuario.usuario,
      rol: this.nuevoUsuario.rol as UsuarioSistema['rol'],
      estado: 'Activo'
    });

    this.mensaje = 'Usuario creado correctamente.';
    this.mostrarFormulario = false;

    this.nuevoUsuario = {
      nombre: '',
      correo: '',
      usuario: '',
      contrasena: '',
      rol: ''
    };
  }

  cambiarEstado(usuario: UsuarioSistema): void {
    usuario.estado = usuario.estado === 'Activo' ? 'Inactivo' : 'Activo';
  }
}