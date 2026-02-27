import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ArtsResumeComponent } from './pages/resume/arts-resume/arts-resume.component';
import { TechnicalResumeComponent } from './pages/resume/technical-resume/technical-resume.component';
import { Header } from './components/header/header.component';
import { Footer } from './components/footer/footer.component';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FormsModule } from '@angular/forms';
import { NgModel } from '@angular/forms';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'technical-resume', component: TechnicalResumeComponent },
  { path: 'arts-resume', component: ArtsResumeComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    Header,
    Footer,
    NzMenuModule,
    NzIconModule,
    CommonModule,
    NzButtonModule,
    HomeComponent,
    AboutComponent,
    ProjectsComponent,
    ContactComponent,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  declarations: [
    
  ],
  exports: [RouterModule
  ],
})
export class AppRoutingModule {}