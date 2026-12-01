import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DialogEvaluationActualitesComponent} from './dialog-evaluation-actualites.component';
import {TranslateModule} from '@ngx-translate/core';
import {DTOValeur} from '../../../services/valeurs/dto-valeur.interface';
import {VALEURS} from '../../../services/jdd/jdd-valeurs.dataset';
import {of} from 'rxjs';
import {AbcBourseService} from '../../../services/abc-bourse/abc-bourse.service';

describe('DialogConseils', () => {
  let component: DialogEvaluationActualitesComponent;
  let fixture: ComponentFixture<DialogEvaluationActualitesComponent>;

  const mockAbcBourseService = jasmine.createSpyObj('AbcBourseService', ['chargerActualitesAvecScore']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DialogEvaluationActualitesComponent,
        TranslateModule.forRoot({})
      ],
      providers: [
        {provide: AbcBourseService, useValue: mockAbcBourseService}
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DialogEvaluationActualitesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.detectChanges();
    const valeurByTicker = new Map<string, DTOValeur>();
    VALEURS.forEach(valeur => valeurByTicker!.set(valeur.ticker, valeur));
    mockAbcBourseService.chargerActualitesAvecScore.and.returnValue(of([]));
    fixture.componentRef.setInput('valeurs', valeurByTicker);
    component.reinitialiserVue();
  });
});
