import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeeListPage } from './employeee-list-page';

describe('EmployeeeListPage', () => {
  let component: EmployeeeListPage;
  let fixture: ComponentFixture<EmployeeeListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeeListPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeeListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
