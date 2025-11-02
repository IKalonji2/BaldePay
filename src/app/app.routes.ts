import { Routes } from '@angular/router';
import { LoginComponent } from './pages/auth/login/login.component';
import { SignupComponent } from './pages/auth/signup/signup.component';
import { DashboardComponent } from './pages/wallet/dashboard/dashboard.component';
import { BuyComponent } from './pages/wallet/buy/buy.component';
import { SendComponent } from './pages/wallet/send/send.component';
import { WithdrawComponent } from './pages/wallet/withdraw/withdraw.component';
import { ViewComponent } from './pages/profile/view/view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'buy', component: BuyComponent },
  { path: 'send', component: SendComponent },
  { path: 'withdraw', component: WithdrawComponent },
  { path: 'profile', component: ViewComponent },
];