import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { TouristComponent } from './tourist/tourist.component';
import { OwnerComponent } from './owner/owner.component';
import { AdminComponent } from './admin/admin.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { HomeComponent } from './home/home.component';
import { HousePhotosComponent } from './house-photos/house-photos.component';
import { HouseComponent } from './house/house.component';

export const routes: Routes = [
    {path: "", component: HomeComponent},
    {path: "login", component: LoginComponent},
    {path: "login-admin", component: LoginAdminComponent},
    {path: "register", component: RegisterComponent},
    {path: "change-password", component: ChangePasswordComponent},
    {path: "tourist", component: TouristComponent},
    {path: "owner", component: OwnerComponent},
    {path: "admin", component: AdminComponent},
    {path: "house/:id/photos", component: HousePhotosComponent},
    {path: "house/:id", component: HouseComponent}
];
