import { Routes } from '@angular/router';
import { Tools } from './tools/tools';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'tools',
        pathMatch:'full',
    },
    {
        path:"tools",
        component:Tools
    }
];
