class Stagiaire {
    constructor(nom, age, filiere, note) {
        this.nom = nom;
        this.age = age;
        this.filiere = filiere;
        this.note = note;
    }
    info() {
        return `${this.nom} - ${this.age} ans - ${this.filiere} - Note : ${this.note}`;
    }
}
const stagiaires = [
    new Stagiaire("Sara", 22, "Développement", 15),
    new Stagiaire("Yassine", 25, "Data", 11),
    new Stagiaire("Imane", 21, "Développement", 17),
    new Stagiaire("Omar", 28, "Réseaux", 9)
];
const s1 = new Stagiaire("Sara", 22, "Développement", 15);
console.log(s1.info());
const noms = stagiaires.map(stagiaire => stagiaire.nom);
console.log("Les noms :", noms);
const admis = stagiaires.filter(stagiaire => stagiaire.note >= 12);
console.log("Les stagiaires admis :", admis);
const stagiaireAge = stagiaires.find(stagiaire => stagiaire.age > 24);
console.log("Premier stagiaire de plus de 24 ans :", stagiaireAge);
stagiaires.forEach(({ nom, note }) => {
    console.log(`Nom : ${nom}, Note : ${note}`);
});
stagiaires.forEach(stagiaire => {
    const resultat = stagiaire.note >= 12 ? "Admis" : "Non admis";
    console.log(`${stagiaire.nom} : ${resultat}`);
});
const afficherStagiaire = ({ nom, age, filiere, note }) => {
    console.log(`${nom}, ${age} ans, ${filiere}, Note : ${note}`);
};
afficherStagiaire(stagiaires[0]);