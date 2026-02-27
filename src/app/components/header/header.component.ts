import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { animate, trigger, state, style, transition } from '@angular/animations';
// import { NgIf } from "../../../../node_modules/@angular/common/common_module.d";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  selector: 'app-header',
  imports: [
    NzIconModule,
    NzMenuModule,
    NzButtonModule,
    NzIconModule,
    NzToolTipModule
    // BrowserAnimationsModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  animations: [
    trigger('fade', [
            transition(':enter', [
                style({ opacity: 1 }),
                animate('1s ease-in', style({ opacity: 0 }))
            ]),
            transition(':leave', [
                style({ opacity: 0 }),
                animate('1s ease-in', style({ opacity: 1 }))
            ])
        ]),
    trigger('openCloseMenu', [
            transition(':enter', [
                style({ transform: 'translateX(120%)' }),
                animate('1s ease-in', style({ transform: 'translateX(0)' }))
            ]),
            transition(':leave', [
                style({ transform: 'translateX(0)' }),
                animate('1s ease-in', style({ transform: 'translateX(120%)' }))
            ])
        ]),
    trigger('openCloseSubmenu', [
            transition(':enter', [
                style({ height: '0px' }),
                animate('1s ease-in', style({ height: '*' }))
            ]),
            transition(':leave', [
                style({ height: '*' }),
                animate('1s ease-in', style({ height: '0px' }))
            ])
        ])
  ]
})
export class Header {

  toggleDarkMode() {
    document.body.classList.toggle('dark');
  }
  isCollapsed = true;
  submenuOpen = false;

  toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
  }
  toggleSubmenu(): void {
    this.submenuOpen = !this.submenuOpen;
  }
}

