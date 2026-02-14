import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ClassesComponent } from './components/classes/classes.component';
import { PlansComponent } from './components/plans/plans.component';
import { TrainersComponent } from './components/trainers/trainers.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PaymentComponent } from './components/payment/payment.component';
import { CreateGymComponent } from './components/create-gym/create-gym.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'classes', component: ClassesComponent },
    { path: 'plans', component: PlansComponent },
    { path: 'payment', component: PaymentComponent },
    { path: 'trainers', component: TrainersComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    {
        path: 'create-gym',
        component: CreateGymComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin', 'SuperAdmin', 'Manager'] }
    },
    { path: '**', redirectTo: '' }
];
