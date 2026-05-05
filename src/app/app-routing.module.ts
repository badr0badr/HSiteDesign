import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';
import { ExamComponent } from './components/exam/exam.component';
import { HomeComponent } from './components/Home/home/home.component';

const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', component: LoginComponent, data:{ hideFooter : true }, title: 'Login'},
  {path: 'exam',canActivate:[authGuard], component: ExamComponent, title: 'Exam'},
  {path: 'home',canActivate:[authGuard], component: HomeComponent, title: 'Home'},
  {path: '**', component: NotfoundComponent, title: 'NotFound'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
