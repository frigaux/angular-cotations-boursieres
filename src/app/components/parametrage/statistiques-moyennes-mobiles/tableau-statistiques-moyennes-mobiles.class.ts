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

  protected styleComparaison(val1: number, val2: number): string {
    val1 = Math.abs(val1) || 0;
    val2 = Math.abs(val2) || 0;
    if (val1 >= val2 * 2) {
      return 'tres_positif';
    }
    if (val1 >= val2) {
      return 'positif';
    }
    if (val2 >= val1 * 2) {
      return 'tres_negatif';
    }
    return 'negatif';
  }
}
