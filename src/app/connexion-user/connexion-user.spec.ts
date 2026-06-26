import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnexionUser } from './connexion-user';

describe('ConnexionUser', () => {
  let component: ConnexionUser;
  let fixture: ComponentFixture<ConnexionUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnexionUser],
    }).compileComponents();

    fixture = TestBed.createComponent(ConnexionUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
