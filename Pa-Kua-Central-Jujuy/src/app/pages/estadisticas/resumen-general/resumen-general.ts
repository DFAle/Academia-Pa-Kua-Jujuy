import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsDirective } from 'ngx-echarts';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-resumen-general',
  standalone: true,
  imports: [
    CommonModule,
    NgxEchartsDirective
  ],
  templateUrl: './resumen-general.html',
  styleUrl: './resumen-general.css'
})
export class ResumenGeneralComponent {

  titulo = 'Resumen General';

  descripcion = 'Estado general de la academia';

  estadisticas = [
    {
      titulo: 'Alumnos activos',
      valor: 125,
      descripcion: 'Alumnos registrados',
      icono: 'bi-people',
      color: 'blue'
    },
    {
      titulo: 'Profesores activos',
      valor: 8,
      descripcion: 'Profesores registrados',
      icono: 'bi-person-workspace',
      color: 'green'
    },
    {
      titulo: 'Pagos pendientes',
      valor: 18,
      descripcion: 'Inscripciones sin pagar',
      icono: 'bi-exclamation-circle',
      color: 'yellow'
    },
    {
      titulo: 'Morosidad',
      valor: '14,4%',
      descripcion: 'Sobre lo facturado',
      icono: 'bi-cash-coin',
      color: 'red'
    }
  ];


  alumnosPorProfesor: EChartsOption = {
    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },

    grid: {
      left: '5%',
      right: '8%',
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
        'Maestro A',
        'Maestro B',
        'Maestro C',
        'Maestro D',
        'Maestro E'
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
        data: [32, 25, 20, 18, 15],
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


  cuposPorDisciplina: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params: any) => {
        const inscriptos = params[0].value;
        const disponibles = params[1].value;
        const capacidad = inscriptos + disponibles;

        return `
        <strong>${params[0].name}</strong><br/>
        Alumnos: ${inscriptos}<br/>
        Cupos disponibles: ${disponibles}<br/>
        Capacidad máxima: ${capacidad}
      `;
      }
    },

    legend: {
      bottom: 0,
      textStyle: {
        color: '#cccccc'
      }
    },

    grid: {
      left: '5%',
      right: '8%',
      bottom: '15%',
      top: '5%',
      containLabel: true
    },

    xAxis: {
      type: 'value',
      min: 0,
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
        'Karate',
        'Kung Fu',
        'Tai Chi',
        'Defensa personal'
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
        name: 'Alumnos inscriptos',
        type: 'bar',
        stack: 'cupos',
        barWidth: 20,

        data: [35, 25, 12, 20],

        itemStyle: {
          color: '#ff2020',
          borderRadius: [4, 0, 0, 4]
        }
      },

      {
        name: 'Cupos disponibles',
        type: 'bar',
        stack: 'cupos',
        barWidth: 20,

        data: [5, 5, 13, 0],

        itemStyle: {
          color: '#454545',
          borderRadius: [0, 4, 4, 0]
        }
      }

    ]

  };


  evolucionFinanciera: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'axis',
      backgroundColor: '#252525',
      borderColor: '#444',
      textStyle: {
        color: '#ffffff'
      },
      valueFormatter: (value: any) =>
        '$' + Number(value).toLocaleString('es-AR')
    },

    legend: {
      top: 0,
      textStyle: {
        color: '#cccccc'
      }
    },

    grid: {
      left: '5%',
      right: '5%',
      bottom: '10%',
      top: '18%',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: [
        'Jul',
        'Ago',
        'Sep',
        'Oct',
        'Nov',
        'Dic'
      ],
      axisLabel: {
        color: '#bdbdbd'
      },
      axisLine: {
        lineStyle: {
          color: '#444444'
        }
      }
    },

    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#bdbdbd',
        formatter: (value: number) =>
          '$' + (value / 1000000).toFixed(1) + 'M'
      },
      splitLine: {
        lineStyle: {
          color: '#333333'
        }
      }
    },

    series: [

      {
        name: 'Ingresos',
        type: 'line',
        smooth: true,
        symbolSize: 7,
        data: [
          1500000,
          1700000,
          1800000,
          1900000,
          2000000,
          2100000
        ],
        lineStyle: {
          width: 3,
          color: '#16c784'
        },
        itemStyle: {
          color: '#16c784'
        },
        areaStyle: {
          opacity: 0.08
        }
      },

      {
        name: 'Gastos',
        type: 'line',
        smooth: true,
        symbolSize: 7,
        data: [
          1100000,
          1200000,
          1250000,
          1300000,
          1350000,
          1400000
        ],
        lineStyle: {
          width: 3,
          color: '#ff3030'
        },
        itemStyle: {
          color: '#ff3030'
        }
      }

    ]

  };

}
