import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DetailsValeurComponent} from './details-valeur.component';
import {TranslateModule} from '@ngx-translate/core';
import {CoursService} from '../../../services/cours/cours.service';
import {of} from 'rxjs';
import {provideAnimations} from '@angular/platform-browser/animations';
import {COURS_TICKER, LISTE_COURS_TICKER_ALLEGE} from '../../../services/jdd/jdd-cours.dataset';
import {ACHATS, VALEUR} from '../../../services/jdd/jdd-valeurs.dataset';
import {DatePipe} from '@angular/common';
import {ConfirmationService} from 'primeng/api';
import {ValeursService} from '../../../services/valeurs/valeurs.service';

describe('DetailsValeurComponent', () => {
  let component: DetailsValeurComponent;
  let fixture: ComponentFixture<DetailsValeurComponent>;

  const cloneACHATS: Function = () => JSON.parse(JSON.stringify(ACHATS));

  const mockCoursService = jasmine.createSpyObj('CoursService', ['chargerCoursTicker', 'chargerCoursTickerAllegeWithLimit']);
  const mockValeursService = jasmine.createSpyObj('ValeursService', ['chargerAchatsTicker', 'enregistrerAchatsTicker', 'onImportAchats']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DetailsValeurComponent,
        TranslateModule.forRoot({})
      ],
      providers: [
        {provide: CoursService, useValue: mockCoursService},
        {provide: ValeursService, useValue: mockValeursService},
        provideAnimations(),
        ConfirmationService,
        DatePipe
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DetailsValeurComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  describe('Given #chargerCoursTicker et #chargerCoursTickerAllegeWithLimit renvoient des cours', () => {
    beforeEach(() => {
      mockCoursService.chargerCoursTicker.and.returnValue(of(COURS_TICKER));
      mockCoursService.chargerCoursTickerAllegeWithLimit.and.returnValue(of(LISTE_COURS_TICKER_ALLEGE));
      mockValeursService.chargerAchatsTicker.and.returnValue(cloneACHATS()[0].achats);
      mockValeursService.enregistrerAchatsTicker.and.returnValue(undefined);
    });

    it('when l\'input ticker est définie then le composant <p-panel> est rendu', () => {
      const element: HTMLElement = fixture.nativeElement;
      fixture.componentRef.setInput('valeur', VALEUR);
      fixture.detectChanges();
      expect(component.cours).toBeDefined();
    });
  });
});
