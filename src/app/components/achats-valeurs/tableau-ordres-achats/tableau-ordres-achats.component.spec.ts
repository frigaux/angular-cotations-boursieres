import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TableauOrdresAchatsComponent} from './tableau-ordres-achats.component';
import {CoursService} from '../../../services/cours/cours.service';
import {TranslateModule} from '@ngx-translate/core';
import {ValeursService} from '../../../services/valeurs/valeurs.service';
import {BoursoramaService} from '../../../services/boursorama/boursorama.service';
import {ConfirmationService} from 'primeng/api';

describe('TableauOrdresAchatsComponent', () => {
  let component: TableauOrdresAchatsComponent;
  let fixture: ComponentFixture<TableauOrdresAchatsComponent>;

  const mockValeursService = jasmine.createSpyObj('ValeursService', ['onUpdateAchats', 'onImportAchats', 'chargerValeurs', 'chargerAchats', 'enregistrerAchatsTicker', 'chargerAchatsTicker']);
  const mockCoursService = jasmine.createSpyObj('CoursService', ['chargerCoursTickersAllegeWithLimit']);
  const mockBoursoramaService = jasmine.createSpyObj('BoursoramaService', ['chargerCoursTickers']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TableauOrdresAchatsComponent,
        TranslateModule.forRoot({})
      ],
      providers: [
        {provide: ValeursService, useValue: mockValeursService},
        {provide: CoursService, useValue: mockCoursService},
        {provide: BoursoramaService, useValue: mockBoursoramaService},
        ConfirmationService
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TableauOrdresAchatsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });
});
