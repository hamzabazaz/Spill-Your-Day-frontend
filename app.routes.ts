import { Routes } from '@angular/router';
import { LoginComponent } from './auth/components/login/login.component';
import { SignupComponent } from './auth/components/signup/signup.component';

export const routes: Routes = [
     { path: '', redirectTo: '/login', pathMatch: 'full' },
    {path:"login", component:LoginComponent},
    {path:"signup", component:SignupComponent},
    {path:"admin", loadChildren: ()=>import("./module/admin/admin.module").then(e=>e.AdminModule)},
    {path:"friend", loadChildren: ()=>import("./module/friend/friend.module").then(e=>e.FriendModule)}
];
