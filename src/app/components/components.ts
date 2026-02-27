import { NgModule } from '@angular/core';
import { Header } from './header/header.component';
import { Footer } from './footer/footer.component';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzButtonModule } from 'ng-zorro-antd/button';

@NgModule({
  
  imports: [Header, Footer, NzIconModule, NzMenuModule, NzButtonModule],
  exports: [Header, Footer, NzIconModule, NzMenuModule, NzButtonModule],
})

export class Components {

}