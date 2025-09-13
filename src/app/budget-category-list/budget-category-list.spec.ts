import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetCategoryList } from './budget-category-list';

describe('BudgetCategoryList', () => {
  let component: BudgetCategoryList;
  let fixture: ComponentFixture<BudgetCategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetCategoryList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BudgetCategoryList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
