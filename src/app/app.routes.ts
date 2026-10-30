import { Routes } from '@angular/router';
import { PublicNav } from './+public/public-nav/ui/public-nav';
import { AdminsNav } from './+admins/admins-nav/ui/admins-nav';
import { Signin } from './+admins/+pages/signin/ui/signin';
import { adminsGuard } from './+admins/+guards/admins-guard';
import { Books } from './+admins/+pages/books/ui/books';

export const routes: Routes = [
{path:'public',component:PublicNav},
{path:'admins',canActivate:[adminsGuard],component:AdminsNav,children:[
  {path:'books',component:Books}
]},
{path:'signin',component:Signin},
{path:'',redirectTo:'public', pathMatch:'full'}
];
