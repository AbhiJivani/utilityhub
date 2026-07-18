import { Routes } from '@angular/router';
import { Tools } from './tools/tools';
import { JsonFormatter } from './features/pages/json-formatter/json-formatter';
import { JsonValidator } from './features/pages/json-validator/json-validator';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'tools',
        pathMatch:'full',
    },
    {
        path:"tools",
        children:[
            {
                path:"",
                component:Tools,
            },
            {
                path:'json-formatter',
                component:JsonFormatter
            },   
            {
                path:'json-validator',
                component:JsonValidator
            }   
        ]
    }
];
