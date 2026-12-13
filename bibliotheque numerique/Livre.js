export default class Livre {
    constructor(titre, auteur, annee, disponible) {
        this.titre = titre;
        this.auteur = auteur;
        this.annee = annee;
        this.disponible = disponible;
    }
    description() {
        return `${this.titre} - ${this.auteur} - ${this.annee}`;
    }
}
export const nomBibliotheque = "Bibliothèque CMC";

export function afficherMessage(message) {
    console.log(message);
}