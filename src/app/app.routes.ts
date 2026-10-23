import { Routes } from '@angular/router';
import { PublicNav } from './+public/public-nav/ui/public-nav';
import { AdminsNav } from './+admins/admins-nav/ui/admins-nav';
import { Signin } from './+admins/+pages/signin/ui/signin';

export const routes: Routes = [
{path:'public',component:PublicNav},
{path:'admins',component:AdminsNav},
{path:'signin',component:Signin}
];
