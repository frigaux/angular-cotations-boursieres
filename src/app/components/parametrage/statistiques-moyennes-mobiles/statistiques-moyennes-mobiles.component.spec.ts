import {ComponentFixture, TestBed} from '@angular/core/testing';

import {StatistiquesMoyennesMobilesComponent} from './statistiques-moyennes-mobiles.component';
import {TranslateModule} from '@ngx-translate/core';

describe('StatistiquesMoyennesMobilesComponent', () => {
  let component: StatistiquesMoyennesMobilesComponent;
  let fixture: ComponentFixture<StatistiquesMoyennesMobilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StatistiquesMoyennesMobilesComponent,
        TranslateModule.forRoot({})
      ],
    })
      .compileComponents();

    fixture = TestBed.createComponent(StatistiquesMoyennesMobilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TODO
});
