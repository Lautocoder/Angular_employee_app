import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEmployeeePage } from './add-employeee-page';

describe('AddEmployeeePage', () => {
  let component: AddEmployeeePage;
  let fixture: ComponentFixture<AddEmployeeePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEmployeeePage],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEmployeeePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
