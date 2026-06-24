import { Injectable } from '@angular/core';

export interface RegistroUser {
  ID_user: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  estado: string;
  edad: number | null;
  curp: string;
  rfc: string;
  grado_estudios: string;
  terminos_condiciones: boolean;
}

export interface PerfilUsuarioUI {
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  estado: string;
  ciudad: string;
  edad: number | null;

  // extras para UI
  codigo?: string;
  fecha_registro?: string; // ISO
  photoUrl?: string;
  rolEtiqueta?: string; // ej. "DOCENTE BUAP"
}

export type RegistroErrors = Partial<Record<keyof RegistroUser, string>>;

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

  /* =========================================================
     1) ESQUEMA (modelo base)
     ========================================================= */
  public esquemaUser(): RegistroUser {
    return {
      ID_user: '',
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      estado: '',
      edad: null,
      curp: '',
      rfc: '',
      grado_estudios: '',
      terminos_condiciones: false
    };
  }

  public validarUsuario(user: RegistroUser): RegistroErrors {
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/;
    const alfanumerico = /^[A-Za-z0-9]+$/;
    const direccionValida = /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 #.,-]+$/;
    const curpRegex = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[A-Z0-9][0-9]$/;
    const rfcRegex = /^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/;

    const errors: RegistroErrors = {};

    if (!user.ID_user?.trim()) {
      errors.ID_user = 'El ID de usuario es obligatorio.';
    } else if (user.ID_user.length !== 8) {
      errors.ID_user = 'El ID de usuario debe tener exactamente 8 caracteres.';
    } else if (!alfanumerico.test(user.ID_user)) {
      errors.ID_user = 'El ID de usuario debe ser alfanumérico.';
    }

    if (!user.first_name?.trim()) {
      errors.first_name = 'El nombre es obligatorio.';
    } else if (!alfanumerico.test(user.first_name)) {
      errors.first_name = 'El nombre sólo puede contener letras y números.';
    }

    if (!user.last_name?.trim()) {
      errors.last_name = 'El apellido es obligatorio.';
    } else if (!soloLetras.test(user.last_name)) {
      errors.last_name = 'El apellido sólo puede contener letras.';
    }

    if (!user.email?.trim()) {
      errors.email = 'El correo es obligatorio.';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user.email)) {
      errors.email = 'El correo no es válido.';
    }

    if (!user.password) {
      errors.password = 'La contraseña es obligatoria.';
    } else if (/\s/.test(user.password)) {
      errors.password = 'La contraseña no debe contener espacios.';
    } else if (user.password.length < 8) {
      errors.password = 'La contraseña debe tener al menos 8 caracteres.';
    }

    if (!user.confirm_password) {
      errors.confirm_password = 'Confirma tu contraseña.';
    } else if (user.password !== user.confirm_password) {
      errors.confirm_password = 'Las contraseñas no coinciden.';
    }

    if (!user.telefono?.trim()) {
      errors.telefono = 'El teléfono es obligatorio.';
    } else if (!/^[0-9]{10,15}$/.test(user.telefono)) {
      errors.telefono = 'El teléfono no es válido.';
    }

    if (!user.direccion?.trim()) {
      errors.direccion = 'La dirección es obligatoria.';
    } else if (!direccionValida.test(user.direccion)) {
      errors.direccion = 'La dirección contiene caracteres no permitidos.';
    }

    if (!user.ciudad?.trim()) {
      errors.ciudad = 'La ciudad es obligatoria.';
    } else if (!soloLetras.test(user.ciudad)) {
      errors.ciudad = 'La ciudad sólo puede contener letras.';
    }

    if (!user.estado?.trim()) {
      errors.estado = 'El estado es obligatorio.';
    }

    if (user.edad == null) {
      errors.edad = 'La edad es obligatoria.';
    } else if (user.edad <= 0) {
      errors.edad = 'La edad no es válida.';
    }

    if (!user.curp?.trim()) {
      errors.curp = 'La CURP es obligatoria.';
    } else if (!curpRegex.test(user.curp)) {
      errors.curp = 'La CURP no es válida.';
    }

    if (!user.rfc?.trim()) {
      errors.rfc = 'El RFC es obligatorio.';
    } else if (!rfcRegex.test(user.rfc)) {
      errors.rfc = 'El RFC no es válido.';
    }

    if (!user.grado_estudios?.trim()) {
      errors.grado_estudios = 'El grado de estudios es obligatorio.';
    }

    if (!user.terminos_condiciones) {
      errors.terminos_condiciones = 'Debes aceptar los términos y condiciones.';
    }

    return errors;
  }

}
