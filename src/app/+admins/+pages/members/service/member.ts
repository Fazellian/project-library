import { Injectable } from '@angular/core';
import { Crud } from '../../../../+shared/+Services/crud/crud';

@Injectable({
  providedIn: 'root',
})
export class Member extends Crud<any> {
  override prefix = 'members';
}
