import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { GastosComponent } from './pages/gastos/gastos.component';
import { UpcomingComponent } from './pages/upcoming/upcoming.component';
import { TotalComponent } from './pages/total/total.component';
import { HistoryComponent } from './pages/history/history.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'gastos', component: GastosComponent },
  { path: 'ultimos-consumos', component: UpcomingComponent },
  { path: 'total-mes', component: TotalComponent },
  { path: 'historial', component: HistoryComponent },
];

