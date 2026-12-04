import {Component, OnInit} from '@angular/core';
import {Select, SelectChangeEvent} from 'primeng/select';
import {ValeursService} from '../../../services/valeurs/valeurs.service';
import {DTOValeur} from '../../../services/valeurs/dto-valeur.interface';
import {LoaderComponent} from '../../loader/loader.component';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {InputText} from 'primeng/inputtext';
import {FormsModule} from '@angular/forms';
import {CoursService} from '../../../services/cours/cours.service';
import {DTOCoursTicker} from '../../../services/cours/dto-cours-ticker.interface';
import {Ligne} from './ligne.interface';
import {PortefeuillesService} from '../../../services/portefeuilles/portefeuilles.service';
import {DTOPortefeuille} from '../../../services/portefeuilles/dto-portefeuille.interface';
import {FloatLabel} from 'primeng/floatlabel';
import {Tooltip} from 'primeng/tooltip';
import {Toast} from 'primeng/toast';
import {MessageService} from 'primeng/api';
import {
  TableauCoursSurMoyennesMobilesComponent
} from './tableau-cours-sur-moyennes-mobiles/tableau-cours-sur-moyennes-mobiles.component';
import {
  TableauComparaisonMoyennesMobilesComponent
} from './tableau-comparaison-moyennes-mobiles/tableau-comparaison-moyennes-mobiles.component';

@Component({
  selector: 'app-statistiques-moyennes-mobiles',
  imports: [
    Select,
    LoaderComponent,
    TranslatePipe,
    InputText,
    FormsModule,
    FloatLabel,
    Tooltip,
    Toast,
    TableauCoursSurMoyennesMobilesComponent,
    TableauComparaisonMoyennesMobilesComponent
  ],
  providers: [MessageService],
  templateUrl: './statistiques-moyennes-mobiles.component.html',
  styleUrl: './statistiques-moyennes-mobiles.component.sass',
})
export class StatistiquesMoyennesMobilesComponent implements OnInit {
  private static readonly NB_COURS_MAX = 100;

  // chargement des valeurs
  protected loading: boolean = true;

  // formulaire
  protected portefeuilles?: Array<DTOPortefeuille>;
  protected valeurs?: DTOValeur[];
  protected saisieMM: string = "200;150;100;50;25;10;5;4;3;2;1";

  // données pour la vue
  protected moyennesMobiles: number[] = this.stringToArray(this.saisieMM);
  protected lignesCoursMM?: Ligne[];
  protected lignesMM?: Ligne[];
  protected valeursSelectionnees: DTOValeur[] = [];

  // privé
  private statistiquesCoursMM: any = {};
  private statistiquesMM: any = {};
  private valeurByTicker?: Map<string, DTOValeur>;

  constructor(private portefeuillesService: PortefeuillesService,
              private valeursService: ValeursService,
              private coursService: CoursService,
              private messageService: MessageService,
              private translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.portefeuilles = this.portefeuillesService.charger();
    this.valeursService.chargerValeurs().subscribe(valeurs => {
      this.valeurByTicker = new Map<string, DTOValeur>();
      valeurs.forEach(valeur => this.valeurByTicker!.set(valeur.ticker, valeur));
      valeurs.sort((v1, v2) => v1.libelle.localeCompare(v2.libelle));
      this.valeurs = valeurs;
      this.loading = false;
    });
  }

  protected chargerValeur(event: SelectChangeEvent) {
    if (event.value) {
      const valeur: DTOValeur = event.value;
      this.lignesCoursMM = undefined;
      this.lignesMM = undefined;
      this.coursService.chargerCoursTickerWithLimit(valeur.ticker, StatistiquesMoyennesMobilesComponent.NB_COURS_MAX)
        .subscribe(cours => {
          if (this.verifierCours(cours, valeur)) {
            this.valeursSelectionnees.push(valeur);
            this.calculerStatsCoursMM(this.statistiquesCoursMM, cours, valeur);
            this.lignesCoursMM = this.convertirStatsEnTableau(this.statistiquesCoursMM);
            this.calculerStatsMM(this.statistiquesMM, cours, valeur);
            this.lignesMM = this.convertirStatsEnTableau(this.statistiquesMM);
          }
        });
    }
  }

  protected retirerValeur(valeur: DTOValeur) {
    const tickers = this.valeursSelectionnees
      .filter(v => v.ticker !== valeur.ticker)
      .map(valeur => valeur.ticker);
    this.reinitialiser();
    this.chargerTickers(tickers.values());
  }

  protected moyennesMobilesModifiees(event: any) {
    this.moyennesMobiles = this.stringToArray(event.target.value);
    this.saisieMM = this.arrayToString(this.moyennesMobiles);
    const tickers = this.valeursSelectionnees.map(valeur => valeur.ticker);
    this.reinitialiser();
    this.chargerTickers(tickers.values());
  }

  protected chargerPortefeuille(event: SelectChangeEvent) {
    if (event.value) {
      const portefeuille: DTOPortefeuille = event.value;
      this.reinitialiser();
      this.chargerTickers(portefeuille.tickers.values());
    }
  }

  private stringToArray(liste: string): number[] {
    return liste.split(';')
      .map(v => Number(v))
      .filter(v => Number.isInteger(v) && v > 0);
  }

  private arrayToString(moyennesMobiles: number[]): string {
    if (moyennesMobiles.length > 0) {
      return moyennesMobiles
        .map(m => String(m))
        .reduce((m1, m2) => `${m1};${m2}`);
    }
    return '';
  }

  private calculerStatsCoursMM(statistiques: any, coursAntiChronologique: DTOCoursTicker[], valeur: DTOValeur) {
    for (let i = coursAntiChronologique.length - 1; i > 0; i--) {
      const c1: DTOCoursTicker = coursAntiChronologique[i];
      const c2: DTOCoursTicker = coursAntiChronologique[i - 1];
      let s = statistiques;
      for (const i of this.moyennesMobiles) {
        if (c1.cloture < c1.moyennesMobiles[i - 1]) {
          s = this.initialiserPropriete(s, 'm-', {});
        } else {
          s = this.initialiserPropriete(s, 'm+', {});
        }
      }
      this.initialiserPropriete(s, 'p', [])
        .push((c2.cloture / c1.cloture) - 1);
    }
  }

  private calculerStatsMM(statistiques: any, coursAntiChronologique: DTOCoursTicker[], valeur: DTOValeur) {
    for (let i = coursAntiChronologique.length - 1; i > 0; i--) {
      const c1: DTOCoursTicker = coursAntiChronologique[i];
      const c2: DTOCoursTicker = coursAntiChronologique[i - 1];
      let s = statistiques;
      for (let j = 0; j < this.moyennesMobiles.length - 1; j++) {
        const m1 = this.moyennesMobiles[j];
        const m2 = this.moyennesMobiles[j + 1];
        if (c1.moyennesMobiles[m2 - 1] < c1.moyennesMobiles[m1 - 1]) {
          s = this.initialiserPropriete(s, 'm-', {});
        } else {
          s = this.initialiserPropriete(s, 'm+', {});
        }
      }
      this.initialiserPropriete(s, 'p', [])
        .push((c2.cloture / c1.cloture) - 1);
    }
  }

  private verifierCours(coursAntiChronologique: DTOCoursTicker[], valeur: DTOValeur): boolean {
    const max = Math.max(...this.moyennesMobiles);
    const erreur = coursAntiChronologique.find(cours => cours.moyennesMobiles.length < max);
    if (erreur) {
      const summary = this.translateService.instant('COMPOSANTS.PARAMETRAGE.STATISTIQUES_MOYENNES_MOBILES.ERREUR');
      const detail = this.translateService.instant('COMPOSANTS.PARAMETRAGE.STATISTIQUES_MOYENNES_MOBILES.PAS_ASSEZ_MM', {
        'nbMM': erreur.moyennesMobiles.length,
        'valeur': valeur.libelle
      });
      this.messageService.add({summary, detail});
      return false;
    }
    return true;
  }

  private initialiserPropriete(objet: any, propriete: string, valeurInitiale: any): any {
    if (!objet.hasOwnProperty(propriete)) {
      objet[propriete] = valeurInitiale;
    }
    return objet[propriete];
  }

  private convertirStatsEnTableau(statistiques: any): Ligne[] {
    const resultat: Ligne[] = [];
    this.convertirStatsEnTableau_(statistiques, resultat, []);
    return resultat;
  }

  private convertirStatsEnTableau_(statistiques: any, resultat: Ligne[], moyennesMobiles: string[]) {
    if (statistiques.hasOwnProperty('p')) {
      resultat.push(this.construireLigne(statistiques['p'], moyennesMobiles));
    } else {
      if (statistiques.hasOwnProperty('m-')) {
        this.convertirStatsEnTableau_(statistiques['m-'], resultat, moyennesMobiles.concat(['-']));
      }
      if (statistiques.hasOwnProperty('m+')) {
        this.convertirStatsEnTableau_(statistiques['m+'], resultat, moyennesMobiles.concat(['+']));
      }
    }
  }

  private construireLigne(pourcentages: number[], moyennesMobiles: string[]): Ligne {
    let nbPositif = 0, sommePositif = 0, nbNegatif = 0, sommeNegatif = 0;
    pourcentages.forEach((pourcentage) => {
      if (pourcentage < 0) {
        nbNegatif++;
        sommeNegatif += pourcentage;
      } else {
        nbPositif++;
        sommePositif += pourcentage;
      }
    });
    return {
      moyennesMobiles,
      nbPositif,
      moyennePositif: sommePositif / nbPositif,
      nbNegatif,
      moyenneNegatif: sommeNegatif / nbNegatif
    };
  }

  private reinitialiser() {
    this.lignesCoursMM = undefined;
    this.lignesMM = undefined;
    this.valeursSelectionnees = [];
    this.statistiquesCoursMM = {};
    this.statistiquesMM = {};
  }

  private chargerTickers(iteratorTickers: ArrayIterator<string>) {
    const next = iteratorTickers.next();
    if (!next.done) {
      const valeur = this.valeurByTicker!.get(next.value)!;
      this.coursService.chargerCoursTickerWithLimit(next.value, StatistiquesMoyennesMobilesComponent.NB_COURS_MAX)
        .subscribe(cours => {
          if (this.verifierCours(cours, valeur)) {
            this.valeursSelectionnees.push(valeur);
            this.calculerStatsCoursMM(this.statistiquesCoursMM, cours, valeur);
            this.lignesCoursMM = this.convertirStatsEnTableau(this.statistiquesCoursMM);
            this.calculerStatsMM(this.statistiquesMM, cours, valeur);
            this.lignesMM = this.convertirStatsEnTableau(this.statistiquesMM);
          }
          this.chargerTickers(iteratorTickers);
        });
    }
  }
}
