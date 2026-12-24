
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsDirective } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-facturacion-finanzas',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    NgxEchartsDirective
  ],
  templateUrl: './facturacion-finanzas.html',
  styleUrl: './facturacion-finanzas.css'
})
export class FacturacionFinanzasComponent {

  titulo = 'Facturación y Finanzas';

  descripcion = 'Control financiero de la academia';

  periodoSeleccionado = 'Diciembre 2026';

  estadisticas = [
    {
      titulo: 'Ingresos del período',
      valor: 850000,
      descripcion: 'Total de ingresos registrados',
      icono: 'bi-cash-stack',
      color: 'green'
    },
    {
      titulo: 'Egresos del período',
      valor: 320000,
      descripcion: 'Total de gastos registrados',
      icono: 'bi-wallet2',
      color: 'red'
    },
    {
      titulo: 'Balance neto',
      valor: 530000,
      descripcion: 'Ingresos menos egresos',
      icono: 'bi-graph-up-arrow',
      color: 'blue'
    },
    {
      titulo: 'Movimientos',
      valor: 64,
      descripcion: 'Operaciones del período',
      icono: 'bi-arrow-left-right',
      color: 'yellow'
    }
  ];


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
          '$' + (value / 1000).toFixed(0) + 'k'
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
          550000,
          620000,
          680000,
          720000,
          790000,
          850000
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
        name: 'Egresos',
        type: 'line',
        smooth: true,
        symbolSize: 7,
        data: [
          280000,
          300000,
          290000,
          310000,
          315000,
          320000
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


  gastosPorCategoria: EChartsOption = {

    backgroundColor: 'transparent',

    tooltip: {
      trigger: 'item',
      backgroundColor: '#252525',
      borderColor: '#444',
      textStyle: {
        color: '#ffffff'
      },
      formatter: '{b}: ${c} ({d}%)'
    },

    legend: {
      bottom: 0,
      textStyle: {
        color: '#cccccc'
      }
    },

    series: [
      {
        name: 'Gastos',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['50%', '45%'],

        avoidLabelOverlap: true,

        itemStyle: {
          borderRadius: 6,
          borderColor: '#202020',
          borderWidth: 3
        },

        label: {
          show: false
        },

        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
            color: '#ffffff'
          }
        },

        data: [
          { value: 120000, name: 'Alquiler' },
          { value: 65000, name: 'Servicios' },
          { value: 80000, name: 'Sueldos' },
          { value: 35000, name: 'Equipamiento' },
          { value: 20000, name: 'Otros gastos' }
        ],

        color: [
          '#ff3030',
          '#ff914d',
          '#ffc107',
          '#16c784',
          '#5599ff'
        ]
      }
    ]

  };


  movimientos = [
    {
      concepto: 'Cuota mensual - Juan Pérez',
      categoria: 'Cuotas',
      tipo: 'Ingreso',
      fecha: '2026-12-02',
      metodo: 'Transferencia',
      importe: 35000
    },
    {
      concepto: 'Alquiler del salón',
      categoria: 'Alquiler',
      tipo: 'Egreso',
      fecha: '2026-12-03',
      metodo: 'Transferencia',
      importe: 120000
    },
    {
      concepto: 'Inscripción - María González',
      categoria: 'Inscripciones',
      tipo: 'Ingreso',
      fecha: '2026-12-05',
      metodo: 'Efectivo',
      importe: 15000
    },
    {
      concepto: 'Compra de equipamiento',
      categoria: 'Equipamiento',
      tipo: 'Egreso',
      fecha: '2026-12-08',
      metodo: 'Efectivo',
      importe: 35000
    },
    {
      concepto: 'Cuota mensual - Lucas Fernández',
      categoria: 'Cuotas',
      tipo: 'Ingreso',
      fecha: '2026-12-10',
      metodo: 'Transferencia',
      importe: 35000
    },
    {
      concepto: 'Pago de servicios',
      categoria: 'Servicios',
      tipo: 'Egreso',
      fecha: '2026-12-12',
      metodo: 'Transferencia',
      importe: 65000
    },
    {
      concepto: 'Cuota mensual - Sofía Martínez',
      categoria: 'Cuotas',
      tipo: 'Ingreso',
      fecha: '2026-12-15',
      metodo: 'Efectivo',
      importe: 35000
    },
    {
      concepto: 'Pago de honorarios',
      categoria: 'Sueldos',
      tipo: 'Egreso',
      fecha: '2026-12-18',
      metodo: 'Transferencia',
      importe: 80000
    }
  ];



  busquedaMovimiento = '';

  filtroTipo = 'Todos';

  filtroCategoria = 'Todas';

  get categoriasMovimientos(): string[] {
    return [
      ...new Set(this.movimientos.map(m => m.categoria))
    ];
  }

  get movimientosFiltrados() {
    return this.movimientos.filter(movimiento => {

      const coincideBusqueda =
        movimiento.concepto.toLowerCase().includes(
          this.busquedaMovimiento.toLowerCase()
        );

      const coincideTipo =
        this.filtroTipo === 'Todos' ||
        movimiento.tipo === this.filtroTipo;

      const coincideCategoria =
        this.filtroCategoria === 'Todas' ||
        movimiento.categoria === this.filtroCategoria;

      return coincideBusqueda &&
        coincideTipo &&
        coincideCategoria;

    });
  }




  formatearMoneda(valor: number): string {
    return valor.toLocaleString('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    });
  }

}