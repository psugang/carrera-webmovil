import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.import';
import {
  RegistroErrors,
  RegistroUser,
  UsuariosService
} from '../../services/usuarios-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-screen',

  standalone: true,

  imports: [
    ...SHARED_IMPORTS
  ],

  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  public user!: RegistroUser;
  public errors: RegistroErrors = {};
  public touched: Partial<Record<keyof RegistroUser, boolean>> = {};
  public isLoading = false;

  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';

  public hide_2 = true;
  public inputType_2: 'password' | 'text' = 'password';

  public edades: Array<{ value: number }> = [];

  public gradosEst = [
    'NINGUNO',
    'PRIMARIA',
    'SECUNDARIA',
    'BACHILLERATO',
    'LICENCIATURA',
    'MAESTRIA',
    'DOCTORADO'
  ]

  public estados = [
    'AGUASCALIENTES',
    'BAJA CALIFORNIA',
    'BAJA CALIFORNIA SUR',
    'CAMPECHE',
    'COAHUILA',
    'COLIMA',
    'CHIAPAS',
    'CHIHUAHUA',
    'CIUDAD DE MÉXICO',
    'DURANGO',
    'GUANAJUATO',
    'GUERRERO',
    'HIDALGO',
    'JALISCO',
    'MÉXICO',
    'MICHOACÁN',
    'MORELOS',
    'NAYARIT',
    'NUEVO LEÓN',
    'OAXACA',
    'PUEBLA',
    'QUERÉTARO',
    'QUINTANA ROO',
    'SAN LUIS POTOSÍ',
    'SINALOA',
    'SONORA',
    'TABASCO',
    'TAMAULIPAS',
    'TLAXCALA',
    'VERACRUZ',
    'YUCATÁN',
    'ZACATECAS'
  ]

  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.usuariosService.esquemaUser();
    this.llenarArrayEdades();
  }

  public get formularioInvalido(): boolean {
    if (!this.user) {
      return true;
    }

    return Object.keys(this.usuariosService.validarUsuario(this.user)).length > 0;
  }

  private llenarArrayEdades(): void {
    this.edades = Array.from(
      { length: 63 },
      (_, i) => ({ value: i + 18 })
    );
  }

  public terminosCondiciones(): void {
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    this.marcarTodosLosCampos();
    this.errors = this.usuariosService.validarUsuario(this.user);

    if (Object.keys(this.errors).length > 0) {
      return;
    }
    
    if (this.isLoading) {
      return;
    }

    console.log('Registro de usuario:', this.user);
    this.isLoading = true;
  }

  public validarFormulario(campo?: keyof RegistroUser): void {
    if (!this.user) {
      return;
    }

    if (campo) {
      this.touched[campo] = true;
    }

    const errors = this.usuariosService.validarUsuario(this.user);
    this.errors = Object.keys(errors).reduce((acc, key) => {
      const campoActual = key as keyof RegistroUser;

      if (this.touched[campoActual]) {
        acc[campoActual] = errors[campoActual];
      }

      return acc;
    }, {} as RegistroErrors);
  }

  public actualizarAlfanumerico(campo: keyof RegistroUser, value: string, uppercase = false): void {
    const limpio = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ0-9]/g, '');
    (this.user as any)[campo] = uppercase ? limpio.toUpperCase() : limpio;
    this.validarFormulario(campo);
  }

  public actualizarSoloLetras(campo: keyof RegistroUser, value: string): void {
    (this.user as any)[campo] = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g, '');
    this.validarFormulario(campo);
  }

  public actualizarDireccion(value: string): void {
    this.user.direccion = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ0-9 #.,-]/g, '');
    this.validarFormulario('direccion');
  }

  private marcarTodosLosCampos(): void {
    Object.keys(this.user).forEach((campo) => {
      this.touched[campo as keyof RegistroUser] = true;
    });
  }

  public goLogin(): void {
    this.router.navigate(['']);
  }

  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

  public showConfirmPassword(): void {
    this.hide_2 = !this.hide_2;
    this.inputType_2 = this.hide_2 ? 'password' : 'text';
  } 
}
