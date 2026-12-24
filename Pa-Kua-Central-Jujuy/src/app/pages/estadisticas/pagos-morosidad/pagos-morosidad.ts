
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface AlumnoPago {
  id: number;
  nombre: string;
  disciplina: string;
  profesor: string;
  importe: number;
  importePagado: number;
  vencimiento: string;
}

interface CuotaHistorial {
  periodo: string;
  importe: number;
  importePagado: number;
}

@Component({
  selector: 'app-pagos-morosidad',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './pagos-morosidad.html',
  styleUrl: './pagos-morosidad.css'
})
export class PagosMorosidadComponent {

  // =====================================
  // PERIODO
  // =====================================

  periodoSeleccionado = '2026-12';

  // =====================================
  // FILTROS
  // =====================================

  busqueda = '';
  disciplinaSeleccionada = '';
  estadoSeleccionado = '';

  // =====================================
  // DATOS ILUSTRATIVOS
  // =====================================

  alumnos: AlumnoPago[] = [
    {
      id: 1,
      nombre: 'María González',
      disciplina: 'Pa-Kua',
      profesor: 'Juan Pérez',
      importe: 25000,
      importePagado: 0,
      vencimiento: '10/12/2026'
    },
    {
      id: 2,
      nombre: 'Carlos Rodríguez',
      disciplina: 'Armas',
      profesor: 'Laura Gómez',
      importe: 30000,
      importePagado: 15000,
      vencimiento: '10/12/2026'
    },
    {
      id: 3,
      nombre: 'Lucía Pérez',
      disciplina: 'Acrobacia',
      profesor: 'Pedro López',
      importe: 22000,
      importePagado: 0,
      vencimiento: '10/12/2026'
    },
    {
      id: 4,
      nombre: 'Federico Sánchez',
      disciplina: 'Pa-Kua',
      profesor: 'Juan Pérez',
      importe: 25000,
      importePagado: 0,
      vencimiento: '10/12/2026'
    },
    {
      id: 5,
      nombre: 'Sofía Martínez',
      disciplina: 'Armas',
      profesor: 'Laura Gómez',
      importe: 30000,
      importePagado: 30000,
      vencimiento: '10/12/2026'
    },
    {
      id: 6,
      nombre: 'Lucas Fernández',
      disciplina: 'Pa-Kua',
      profesor: 'Juan Pérez',
      importe: 25000,
      importePagado: 25000,
      vencimiento: '10/12/2026'
    },
    {
      id: 7,
      nombre: 'Camila Torres',
      disciplina: 'Acrobacia',
      profesor: 'Pedro López',
      importe: 22000,
      importePagado: 22000,
      vencimiento: '10/12/2026'
    },
    {
      id: 8,
      nombre: 'Mateo Díaz',
      disciplina: 'Pa-Kua',
      profesor: 'Juan Pérez',
      importe: 25000,
      importePagado: 25000,
      vencimiento: '10/12/2026'
    }
  ];

  // =====================================
  // ESTADOS DE PAGO
  // =====================================

  obtenerEstado(alumno: AlumnoPago): string {

    if (alumno.importePagado >= alumno.importe) {
      return 'Pagado';
    }

    if (alumno.importePagado > 0) {
      return 'Parcial';
    }

    return 'Pendiente';
  }

  obtenerDeuda(alumno: AlumnoPago): number {
    return Math.max(0, alumno.importe - alumno.importePagado);
  }

  // =====================================
  // INDICADORES KPI
  // =====================================

  get totalAlumnos(): number {
    return this.alumnos.length;
  }

  get alumnosConDeuda(): number {
    return this.alumnos.filter(
      alumno => this.obtenerDeuda(alumno) > 0
    ).length;
  }

  get alumnosAlDia(): number {
    return this.alumnos.filter(
      alumno => this.obtenerDeuda(alumno) === 0
    ).length;
  }

  get totalAdeudado(): number {
    return this.alumnos.reduce(
      (total, alumno) => total + this.obtenerDeuda(alumno),
      0
    );
  }

  get porcentajeMorosidad(): number {
    if (this.totalAlumnos === 0) {
      return 0;
    }

    return Math.round(
      (this.alumnosConDeuda / this.totalAlumnos) * 100
    );
  }

  get porcentajeAlDia(): number {
    if (this.totalAlumnos === 0) {
      return 0;
    }

    return Math.round(
      (this.alumnosAlDia / this.totalAlumnos) * 100
    );
  }

  // =====================================
  // DISCIPLINAS DISPONIBLES
  // =====================================

  get disciplinas(): string[] {
    return [...new Set(
      this.alumnos.map(alumno => alumno.disciplina)
    )];
  }

  // =====================================
  // FILTRADO DE ALUMNOS
  // =====================================

  get alumnosFiltrados(): AlumnoPago[] {

    return this.alumnos.filter(alumno => {

      const coincideNombre = alumno.nombre
        .toLowerCase()
        .includes(this.busqueda.toLowerCase().trim());

      const coincideDisciplina =
        !this.disciplinaSeleccionada ||
        alumno.disciplina === this.disciplinaSeleccionada;

      const estado = this.obtenerEstado(alumno);

      const coincideEstado =
        !this.estadoSeleccionado ||
        estado === this.estadoSeleccionado;

      return coincideNombre &&
        coincideDisciplina &&
        coincideEstado;

    });

  }

  // =====================================
  // FORMATO MONETARIO
  // =====================================

  formatearImporte(importe: number): string {
    return importe.toLocaleString('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    });
  }

  // =====================================
  // MODAL DETALLE DEL ALUMNO
  // =====================================

  modalAbierto = false;

  alumnoSeleccionado: AlumnoPago | null = null;

  historialCuotas: CuotaHistorial[] = [];

  // =====================================
  // ABRIR DETALLE DEL ALUMNO
  // =====================================

  abrirDetalle(alumno: AlumnoPago): void {

    this.alumnoSeleccionado = alumno;

    // Historial ilustrativo.
    // Posteriormente se reemplazará por datos reales.

    this.historialCuotas = [
      {
        periodo: 'Octubre 2026',
        importe: 25000,
        importePagado: 25000
      },
      {
        periodo: 'Noviembre 2026',
        importe: 25000,
        importePagado: 25000
      },
      {
        periodo: 'Diciembre 2026',
        importe: alumno.importe,
        importePagado: alumno.importePagado
      }
    ];

    this.modalAbierto = true;
  }

  // =====================================
  // CERRAR MODAL
  // =====================================

  cerrarDetalle(): void {
    this.modalAbierto = false;
    this.alumnoSeleccionado = null;
    this.historialCuotas = [];
  }

  // =====================================
  // SALDO PENDIENTE DE UNA CUOTA
  // =====================================

  obtenerSaldoCuota(cuota: CuotaHistorial): number {
    return Math.max(0, cuota.importe - cuota.importePagado);
  }

  // =====================================
  // ESTADO DE UNA CUOTA
  // =====================================

  obtenerEstadoCuota(cuota: CuotaHistorial): string {

    if (cuota.importePagado >= cuota.importe) {
      return 'Pagado';
    }

    if (cuota.importePagado > 0) {
      return 'Parcial';
    }

    return 'Pendiente';
  }

  // =====================================
  // DEUDA TOTAL DEL HISTORIAL
  // =====================================

  get deudaHistorial(): number {
    return this.historialCuotas.reduce(
      (total, cuota) => total + this.obtenerSaldoCuota(cuota),
      0
    );
  }
  

}
