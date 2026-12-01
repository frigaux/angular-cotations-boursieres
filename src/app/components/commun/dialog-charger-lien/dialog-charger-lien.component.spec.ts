import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DialogChargerLienComponent} from './dialog-charger-lien.component';
import {AbcBourseService} from '../../../services/abc-bourse/abc-bourse.service';
import {of} from 'rxjs';
import {DTOActualiteTicker} from '../../../services/abc-bourse/dto-actualite-ticker.class';
import {provideAnimations} from '@angular/platform-browser/animations';
import {BoursoramaService} from '../../../services/boursorama/boursorama.service';

describe('DialogChargerLienComponent', () => {
  let component: DialogChargerLienComponent;
  let fixture: ComponentFixture<DialogChargerLienComponent>;

  const mockBoursoramaService = jasmine.createSpyObj('BoursoramaService', ['chargerLien']);
  const mockAbcBourseService = jasmine.createSpyObj('AbcBourseService', ['chargerLien']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogChargerLienComponent],
      providers: [
        {provide: BoursoramaService, useValue: mockBoursoramaService},
        {provide: AbcBourseService, useValue: mockAbcBourseService},
        provideAnimations()
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DialogChargerLienComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Given #chargerLien renvoie une actualité', () => {
    beforeEach(() => {
      mockAbcBourseService.chargerLien.and.returnValue(of(''));
    });

    it('when #reinitialiserVue then le composant est chargé', () => {
      component.afficherActualiteABCBourse(new DTOActualiteTicker('', '', ''));
      fixture.detectChanges(); // appelle le ngOnInit
      expect(component).toBeDefined();
      expect(component.visible).toBeTrue();
    });
  });
});
