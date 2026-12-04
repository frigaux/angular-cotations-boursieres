import {Ligne} from './ligne.interface';

export class TableauStatistiquesMoyennesMobiles {
  // données pour la vue
  protected moyennesMobiles?: number[];
  protected lignes?: Ligne[];

  protected intercepteurDTO(dto: { moyennesMobiles: number[], lignes: Ligne[] } | undefined) {
    if (dto) {
      this.moyennesMobiles = dto.moyennesMobiles;
      this.lignes = dto.lignes;
    }
    return dto;
  }

  protected styleLigne(ligne: Ligne): string {
    if (ligne.nbPositif >= ligne.nbNegatif * 2) {
      return 'tres_positif';
    }
    if (ligne.nbPositif >= ligne.nbNegatif) {
      return 'positif';
    }
    if (ligne.nbNegatif >= ligne.nbPositif * 2) {
      return 'tres_negatif';
    }
    return 'negatif';
  }
}
