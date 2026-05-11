import { Routes } from '@angular/router';
import { VerXMLComponent } from './components/ver-xml/ver-xml.component';
import { CrearXMLComponent } from './components/crear-xml/crear-xml.component';

export const routes: Routes = [
    { path: 'visualizar-xml', component: VerXMLComponent },
    { path: 'crear-nuevo-xml', component: CrearXMLComponent },
    { path: '', redirectTo: '/visualizar-xml', pathMatch: 'full' },
];
