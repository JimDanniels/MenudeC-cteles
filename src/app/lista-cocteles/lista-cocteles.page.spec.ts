import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaCoctelesPage } from './lista-cocteles.page';

describe('ListaCoctelesPage', () => {
  let component: ListaCoctelesPage;
  let fixture: ComponentFixture<ListaCoctelesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaCoctelesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
