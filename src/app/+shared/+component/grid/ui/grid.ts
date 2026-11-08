import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { Observable } from 'rxjs';
import { GridColumn } from '../model/grideColumn';

@Component({
  selector: 'app-grid',
  imports: [AsyncPipe,JsonPipe,Grid],
  templateUrl: './grid.html',
  styleUrl: './grid.css',
})
export class Grid {
  data$ = input<Observable<any>>();
  @Input() columns:GridColumn[] | undefined;
  // @Input() data$:Observable<any[]>|undefined;

}
