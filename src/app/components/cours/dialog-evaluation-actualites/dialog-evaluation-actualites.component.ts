import {Component, input, InputSignal, NgZone, viewChild} from '@angular/core';
import {Dialog} from 'primeng/dialog';
import {LoaderComponent} from '../../loader/loader.component';
import {TranslatePipe} from '@ngx-translate/core';
import {TableModule} from 'primeng/table';
import {DatePipe} from '@angular/common';
import {PopoverActionsValeurComponent} from '../popover-actions-valeur/popover-actions-valeur.component';
import {DTOValeur} from '../../../services/valeurs/dto-valeur.interface';
import {DialogChargerLienComponent} from '../../commun/dialog-charger-lien/dialog-charger-lien.component';
import {IconeVariation} from '../../../directives/icone-variation';
import {AbcBourseService} from '../../../services/abc-bourse/abc-bourse.service';
import {DTOActualitesScoreABCBourse} from '../../../services/abc-bourse/dto-actualites-score-abc-bourse.interface';

@Component({
  selector: 'app-dialog-evaluation-actualites',
  imports: [
    Dialog,
    LoaderComponent,
    TranslatePipe,
    TableModule,
    DatePipe,
    PopoverActionsValeurComponent,
    DialogChargerLienComponent,
    IconeVariation
  ],
  templateUrl: './dialog-evaluation-actualites.component.html',
  styleUrls: ['./dialog-evaluation-actualites.component.sass', '../../commun/barre-superieure.sass']
})
export class DialogEvaluationActualitesComponent {
  private actionsValeur = viewChild(PopoverActionsValeurComponent);
  private dialogChargerLienComponent = viewChild(DialogChargerLienComponent);

  // input/output
  inputValeurs: InputSignal<Map<string, DTOValeur> | undefined> = input(new Map<string, DTOValeur>(),
    {transform: o => this.intercepteurValeurs(o), alias: 'valeurs'});

  // private
  private valeurByTicker?: Map<string, DTOValeur>;

  // données pour la vue
  visible: boolean = false;
  loading: boolean = false;
  heure?: Date;
  actualites?: Array<DTOActualitesScoreABCBourse>;

  constructor(private abcBourseService: AbcBourseService, private zone: NgZone) {
  }

  private intercepteurValeurs(valeurByTicker: Map<string, DTOValeur> | undefined) {
    this.valeurByTicker = valeurByTicker;
    return valeurByTicker;
  }

  reinitialiserVue() {
    if (this.valeurByTicker) {
      this.loading = true;
      this.heure = new Date();
      this.abcBourseService.chargerActualitesAvecScore()
        .subscribe({
          next: actualites => {
            this.zone.run(() => {
              this.actualites = actualites;
              this.loading = false;
            });
          },
          error:
            httpErrorResponse => this.loading = false
        });
    }
  }

  protected afficherActions(event: MouseEvent, actualite: DTOActualitesScoreABCBourse) {
    if (actualite.ticker) {
      this.actionsValeur()?.afficher(event, actualite.ticker);
    }
  }

  protected afficherActualite(actualite: DTOActualitesScoreABCBourse) {
    this.dialogChargerLienComponent()?.afficherActualiteScoreABCBourse(actualite);
  }
}
