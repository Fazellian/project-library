import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminsNav } from './admins-nav';

describe('AdminsNav', () => {
  let component: AdminsNav;
  let fixture: ComponentFixture<AdminsNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminsNav],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminsNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
