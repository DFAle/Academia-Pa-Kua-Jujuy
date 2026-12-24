
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NgxEchartsDirective } from 'ngx-echarts';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-maestros-clases',
  standalone: true,
  imports: [
    CommonModule,
    NgxEchartsDirective
  ],
  templateUrl: './maestros-clases.html',
  styleUrl: './maestros-clases.css'
})
export class MaestrosClasesComponent {

  esNavegador: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.esNavegador = isPlatformBrowser(this.platformId);
  }

  titulo = 'Maestros y Clases';
  descripcion = 'Estadísticas generales del funcionamiento de la academia';

  // ==========================================
  // 1. INDICADORES GENERALES
  // ==========================================

  estadisticas = [
    {
      titulo: 'Alumnos activos',
      valor: 125,
      descripcion: 'Alumnos registrados',
      icono: 'bi-people',
      color: 'blue'
    },
    {
      titulo: 'Maestros activos',
      valor: 8,
      descripcion: 'Maestros registrados',
      icono: 'bi-person-workspace',
      color: 'green'
    },
    {
      titulo: 'Clases activas',
      valor: 12,
      descripcion: 'Clases disponibles',
      icono: 'bi-calendar-check',
      color: 'yellow'
    },
    {
      titulo: 'Disciplinas activas',
      valor: 4,
      descripcion: 'Disciplinas disponibles',
      icono: 'bi-diagram-3',
      color: 'red'
    }
  ];

  // ==========================================
  // 2. ESTADÍSTICAS DE MAESTROS
  // ==========================================

  alumnosPorMaestro: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },

    grid: {
      left: '5%',
      right: '12%',
      bottom: '5%',
      top: '5%',
      containLabel: true
    },

    xAxis: {
      type: 'value',
      minInterval: 1,
      axisLabel: {
        color: '#bdbdbd'
      },
      splitLine: {
        lineStyle: {
          color: '#333333'
        }
      }
    },

    yAxis: {
      type: 'category',
      data: [
        'Maestro Federico',
        'Maestro Carlos',
        'Maestro Martín',
        'Maestro Juan',
        'Maestro Pablo',
        'Maestro Diego'
      ],
      axisLabel: {
        color: '#ffffff'
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      }
    },

    series: [
      {
        name: 'Alumnos',
        type: 'bar',
        data: [42, 32, 25, 18, 15, 12],
        barWidth: 20,

        label: {
          show: true,
          position: 'right',
          color: '#ffffff'
        },

        itemStyle: {
          color: '#ff2020',
          borderRadius: [0, 5, 5, 0]
        }
      }
    ]
  };

  maestrosDetalle = [
    {
      nombre: 'Maestro Federico',
      alumnos: 42,
      clases: 3,
      promedio: 14,
      porcentaje: 33.6
    },
    {
      nombre: 'Maestro Carlos',
      alumnos: 32,
      clases: 2,
      promedio: 16,
      porcentaje: 25.6
    },
    {
      nombre: 'Maestro Martín',
      alumnos: 25,
      clases: 2,
      promedio: 12.5,
      porcentaje: 20
    },
    {
      nombre: 'Maestro Juan',
      alumnos: 18,
      clases: 2,
      promedio: 9,
      porcentaje: 14.4
    },
    {
      nombre: 'Maestro Pablo',
      alumnos: 15,
      clases: 1,
      promedio: 15,
      porcentaje: 12
    },
    {
      nombre: 'Maestro Diego',
      alumnos: 12,
      clases: 1,
      promedio: 12,
      porcentaje: 9.6
    }
  ];

  // ==========================================
  // 3. ESTADÍSTICAS DE CLASES
  // ==========================================

  clasesDetalle = [
    {
      nombre: 'Pa-Kua Adultos',
      disciplina: 'Arte Marcial',
      maestro: 'Maestro Federico',
      alumnos: 22
    },
    {
      nombre: 'Pa-Kua Infantil',
      disciplina: 'Arte Marcial',
      maestro: 'Maestro Carlos',
      alumnos: 18
    },
    {
      nombre: 'Tai Chi',
      disciplina: 'Tai Chi',
      maestro: 'Maestro Martín',
      alumnos: 15
    },
    {
      nombre: 'Armas',
      disciplina: 'Armas',
      maestro: 'Maestro Federico',
      alumnos: 14
    },
    {
      nombre: 'Yoga Chino',
      disciplina: 'Yoga Chino',
      maestro: 'Maestro Juan',
      alumnos: 12
    },
    {
      nombre: 'Defensa Personal',
      disciplina: 'Arte Marcial',
      maestro: 'Maestro Pablo',
      alumnos: 10
    }
  ];

  // ==========================================
  // 4. DISTRIBUCIÓN POR DISCIPLINAS
  // ==========================================

  alumnosPorDisciplina: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} alumnos ({d}%)'
    },

    legend: {
      bottom: 0,
      textStyle: {
        color: '#cccccc'
      }
    },

    series: [
      {
        name: 'Alumnos',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['50%', '45%'],

        itemStyle: {
          borderColor: '#1c1c1c',
          borderWidth: 3
        },

        label: {
          color: '#ffffff',
          formatter: '{d}%'
        },

        data: [
          {
            value: 55,
            name: 'Arte Marcial',
            itemStyle: { color: '#ff3030' }
          },
          {
            value: 30,
            name: 'Tai Chi',
            itemStyle: { color: '#3b82f6' }
          },
          {
            value: 25,
            name: 'Armas',
            itemStyle: { color: '#16c784' }
          },
          {
            value: 15,
            name: 'Yoga Chino',
            itemStyle: { color: '#facc15' }
          }
        ]
      }
    ]
  };

  // ==========================================
  // 5. CAPACIDAD Y DISPONIBILIDAD DE CUPOS
  // ==========================================

  capacidadDisciplinas = [
    {
      nombre: 'Arte Marcial',
      capacidad: 70,
      ocupados: 55,
      disponibles: 15,
      porcentaje: 78.6,
      color: 'green'
    },
    {
      nombre: 'Tai Chi',
      capacidad: 35,
      ocupados: 30,
      disponibles: 5,
      porcentaje: 85.7,
      color: 'yellow'
    },
    {
      nombre: 'Armas',
      capacidad: 25,
      ocupados: 25,
      disponibles: 0,
      porcentaje: 100,
      color: 'red'
    },
    {
      nombre: 'Yoga Chino',
      capacidad: 30,
      ocupados: 15,
      disponibles: 15,
      porcentaje: 50,
      color: 'green'
    }
  ];

  // ==========================================
  // 6. DISTRIBUCIÓN POR DÍAS Y HORARIOS
  // ==========================================

  actividadSemanal: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      position: 'top',
      formatter: (params: any) => {
        return `
          ${params.value[1]}<br/>
          ${params.value[0]}<br/>
          Alumnos: ${params.value[2]}
        `;
      }
    },

    grid: {
      left: '10%',
      right: '8%',
      bottom: '15%',
      top: '5%',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      data: [
        'Lunes',
        'Martes',
        'Miércoles',
        'Jueves',
        'Viernes',
        'Sábado'
      ],
      splitArea: {
        show: true
      },
      axisLabel: {
        color: '#cccccc'
      }
    },

    yAxis: {
      type: 'category',
      data: [
        '09:00',
        '11:00',
        '16:00',
        '18:00',
        '19:00',
        '20:00'
      ],
      splitArea: {
        show: true
      },
      axisLabel: {
        color: '#cccccc'
      }
    },

    visualMap: {
      min: 0,
      max: 30,
      calculable: false,
      orient: 'horizontal',
      left: 'center',
      bottom: 0,
      textStyle: {
        color: '#cccccc'
      },
      inRange: {
        color: ['#242424', '#7f1d1d', '#ff2020']
      }
    },

    series: [
      {
        name: 'Actividad',
        type: 'heatmap',

        data: [
          [0, 2, 12], [0, 3, 25], [0, 4, 28],
          [1, 2, 8], [1, 3, 18], [1, 4, 20],
          [2, 2, 15], [2, 3, 22], [2, 4, 30],
          [3, 2, 10], [3, 3, 20], [3, 4, 25],
          [4, 2, 12], [4, 3, 24], [4, 4, 27],
          [5, 0, 8], [5, 1, 12], [5, 2, 18]
        ],

        label: {
          show: true,
          color: '#ffffff'
        },

        itemStyle: {
          borderColor: '#080808',
          borderWidth: 3
        }
      }
    ]
  };

}
