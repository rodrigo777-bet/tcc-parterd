import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MeusContatosPage } from './meus-contatos.page';

describe('MeusContatosPage', () => {
  let component: MeusContatosPage;
  let fixture: ComponentFixture<MeusContatosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MeusContatosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
