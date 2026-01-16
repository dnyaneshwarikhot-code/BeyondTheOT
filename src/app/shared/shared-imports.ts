import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { PaginationControlsComponent, NgxPaginationModule } from 'ngx-pagination';
import { NgClass, NgStyle, NgFor, NgIf } from '@angular/common';


export const sharedImports = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,
  RouterOutlet,
  // NgxPaginationModule,
  NgClass, NgStyle, NgFor, NgIf,

]
