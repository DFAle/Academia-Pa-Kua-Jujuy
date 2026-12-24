
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

import * as echarts from 'echarts/core';

import { BarChart, PieChart, LineChart, HeatmapChart } from 'echarts/charts';

import {
  TooltipComponent,
  GridComponent,
  LegendComponent,
  VisualMapComponent
} from 'echarts/components';

import { CanvasRenderer } from 'echarts/renderers';

// Registro de componentes utilizados por los gráficos
echarts.use([
  BarChart,
  PieChart,
  LineChart,
  HeatmapChart,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  VisualMapComponent,
  CanvasRenderer
]);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
