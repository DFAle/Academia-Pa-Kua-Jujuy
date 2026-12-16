import { Component, computed, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NgxEchartsDirective } from 'ngx-echarts';
import type { EChartsOption } from 'echarts';

// =====================================
// INTERFACES
// =====================================

type EstadoAlumno = 'Activo' | 'Irregular' | 'Inactivo';

interface Alumno {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  nacimiento: string;
  documento: string;
  telefono: string;
  domicilio: string;
  estado: EstadoAlumno;
}

// =====================================
// COMPONENTE
// =====================================

@Component({
  selector: 'app-gestion-alumnos',
  standalone: true,
  imports: [
    FormsModule,
    NgxEchartsDirective
  ],
  templateUrl: './gestion-alumnos.html',
  styleUrl: './gestion-alumnos.css'
})

export class GestionAlumnosComponent {

  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // =====================================
  // DATOS DE ALUMNOS
  // =====================================

  alumnos = signal<Alumno[]>([
    {
      id: 1,
      nombre: 'Gonzalo',
      email: 'GonzaloG@gmail.com',
      edad: 26,
      nacimiento: '2000-01-01',
      documento: '56464564',
      telefono: '3885803412',
      domicilio: 'Calle Verdadera 1111',
      estado: 'Inactivo'
    },
    {
      id: 2,
      nombre: 'Ale',
      email: 'AleC@gmail.com',
      edad: 25,
      nacimiento: '2001-03-02',
      documento: '12345678',
      telefono: '3888834234',
      domicilio: 'Calle Verdadera 54534',
      estado: 'Inactivo'
    },
    {
      id: 3,
      nombre: 'Maria',
      email: 'MariaG@gmail.com',
      edad: 15,
      nacimiento: '2011-05-01',
      documento: '12345679',
      telefono: '3888888889',
      domicilio: 'Calle Falsa 123',
      estado: 'Inactivo'
    },
    {
      id: 4,
      nombre: 'Juan',
      email: 'Juan@gmail.com',
      edad: 18,
      nacimiento: '2008-06-15',
      documento: '34567890',
      telefono: '3885555555',
      domicilio: 'San Salvador de Jujuy',
      estado: 'Activo'
    }
  ]);

  // =====================================
  // FILTROS
  // =====================================

  busqueda = signal('');

  filtroEstado = signal('Todos');

  filtroProfesor = signal('Todos');

  // =====================================
  // ALUMNOS FILTRADOS
  // =====================================

  alumnosFiltrados = computed(() => {

    const texto = this.busqueda().toLowerCase();

    const estado = this.filtroEstado();

    return this.alumnos().filter(alumno => {

      const coincideTexto =
        alumno.nombre.toLowerCase().includes(texto) ||
        alumno.email.toLowerCase().includes(texto) ||
        alumno.documento.includes(texto);

      const coincideEstado =
        estado === 'Todos' ||
        alumno.estado === estado;

      return coincideTexto && coincideEstado;

    });

  });

  // =====================================
  // ESTADÍSTICAS GENERALES
  // =====================================

  totalAlumnos = computed(() =>
    this.alumnos().length
  );

  activos = computed(() =>
    this.alumnos().filter(a =>
      a.estado === 'Activo'
    ).length
  );

  irregulares = computed(() =>
    this.alumnos().filter(a =>
      a.estado === 'Irregular'
    ).length
  );

  inactivos = computed(() =>
    this.alumnos().filter(a =>
      a.estado === 'Inactivo'
    ).length
  );

  // =====================================
  // GRÁFICO 1: ALUMNOS POR ESTADO
  // =====================================

  estadoOptions = computed<EChartsOption>(() => ({

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} alumnos ({d}%)'
    },

    legend: {
      bottom: 5,
      textStyle: {
        color: '#ccc'
      }
    },

    series: [
      {
        name: 'Alumnos',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['50%', '45%'],

        itemStyle: {
          borderRadius: 7,
          borderColor: '#1b1b1b',
          borderWidth: 3
        },

        label: {
          color: '#fff'
        },

        data: [
          {
            value: this.activos(),
            name: 'Activos',
            itemStyle: {
              color: '#00bd65'
            }
          },
          {
            value: this.irregulares(),
            name: 'Irregulares',
            itemStyle: {
              color: '#e6bd00'
            }
          },
          {
            value: this.inactivos(),
            name: 'Inactivos',
            itemStyle: {
              color: '#ff2525'
            }
          }
        ]
      }
    ]

  }));

  // =====================================
  // GRÁFICO 2: DISTRIBUCIÓN POR EDADES
  // =====================================

  edadesOptions = computed<EChartsOption>(() => {

    const rangos = [
      { nombre: '0-9', min: 0, max: 9 },
      { nombre: '10-14', min: 10, max: 14 },
      { nombre: '15-17', min: 15, max: 17 },
      { nombre: '18-25', min: 18, max: 25 },
      { nombre: '26-35', min: 26, max: 35 },
      { nombre: '36+', min: 36, max: 150 }
    ];

    const alumnos = this.alumnos();

    return {

      backgroundColor: 'transparent',

      tooltip: {
        trigger: 'axis'
      },

      grid: {
        left: 40,
        right: 20,
        bottom: 40,
        top: 25
      },

      xAxis: {
        type: 'category',

        data: rangos.map(r => r.nombre),

        axisLabel: {
          color: '#ccc'
        },

        axisLine: {
          lineStyle: {
            color: '#555'
          }
        }
      },

      yAxis: {
        type: 'value',

        minInterval: 1,

        axisLabel: {
          color: '#ccc'
        },

        splitLine: {
          lineStyle: {
            color: '#333'
          }
        }
      },

      series: [
        {
          name: 'Alumnos',
          type: 'bar',

          data: rangos.map(r =>
            alumnos.filter(a =>
              a.edad >= r.min &&
              a.edad <= r.max
            ).length
          ),

          barWidth: '45%',

          itemStyle: {
            color: '#ff1717',
            borderRadius: [6, 6, 0, 0]
          },

          label: {
            show: true,
            position: 'top',
            color: '#fff'
          }
        }
      ]

    };

  });

  // =====================================
  // GRÁFICO 3: MATRÍCULAS POR MES
  // =====================================

  matriculasOptions: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis'
    },

    grid: {
      left: 40,
      right: 20,
      top: 25,
      bottom: 30
    },

    xAxis: {
      type: 'category',

      boundaryGap: false,

      data: [
        'Ene',
        'Feb',
        'Mar',
        'Abr',
        'May',
        'Jun',
        'Jul',
        'Ago',
        'Sep',
        'Oct',
        'Nov',
        'Dic'
      ],

      axisLabel: {
        color: '#ccc'
      }
    },

    yAxis: {
      type: 'value',

      minInterval: 1,

      axisLabel: {
        color: '#ccc'
      },

      splitLine: {
        lineStyle: {
          color: '#333'
        }
      }
    },

    series: [
      {
        name: 'Matrículas',
        type: 'line',

        smooth: true,

        data: [
          4, 7, 5, 9,
          12, 8, 15, 11,
          14, 10, 12, 16
        ],

        symbolSize: 8,

        lineStyle: {
          color: '#ff1717',
          width: 3
        },

        itemStyle: {
          color: '#ff1717'
        },

        areaStyle: {
          color: 'rgba(255,23,23,0.15)'
        }
      }
    ]

  };

  // =====================================
  // ACCIONES DE FILTROS
  // =====================================

  cambiarEstado(estado: string): void {

    this.filtroEstado.set(estado);

  }

  buscar(texto: string): void {

    this.busqueda.set(texto);

  }

  mostrarTodos(): void {

    this.filtroEstado.set('Todos');

    this.busqueda.set('');

    this.filtroProfesor.set('Todos');

  }

  // =====================================
  // ACCIONES DE ALUMNOS
  // =====================================

  editarAlumno(alumno: Alumno): void {

    console.log('Editar alumno:', alumno);

  }

  eliminarAlumno(id: number): void {

    const confirmar = window.confirm(
      '¿Deseás eliminar este alumno?'
    );

    if (confirmar) {

      this.alumnos.update(lista =>
        lista.filter(a => a.id !== id)
      );

    }

  }

  nuevoAlumno(): void {

    console.log('Abrir formulario de nuevo alumno');

  }

  exportarPadron(): void {

    console.log('Exportar padrón');

  }

}