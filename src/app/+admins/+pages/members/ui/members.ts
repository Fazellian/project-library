import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Grid } from '../../../../+shared/+component/grid/ui/grid';
import { Member } from '../service/member';
import { GridColumn } from '../../../../+shared/+component/grid/model/grideColumn';

@Component({
  selector: 'app-members',
  imports: [Grid],
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members {
  members = inject(Member);
  data$: Observable<any[]> | undefined;
   columns: GridColumn[]=[
      {title:'نام',field:'fullname'},
      {title:'آدرس',field:'address'},
      {title:'شماره همراه',field:'mobileNumber'}
    ];

  ngOnInit(): void {
    this.data$ = this.members.getList();
  }
}
