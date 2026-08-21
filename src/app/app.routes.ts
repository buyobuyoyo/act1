import { Routes } from '@angular/router';
//componentes
import { InicioComponent } from '../app/componentes/inicio.component/inicio.component'
import { AcercaComponent } from '../app/componentes/acerca.component/acerca.component';

export const routes: Routes = [
{

    path: '',
    component: InicioComponent

},
{


    path:'acerca',
    component: AcercaComponent

}
];



