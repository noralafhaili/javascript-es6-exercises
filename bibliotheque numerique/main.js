import Livre, {
    nomBibliotheque,
    afficherMessage
} from "./Livre.js";
const livres = [
    new Livre("JavaScript", "David Flanagan", 2020, true),
    new Livre("Python", "Mark Lutz", 2019, true),
    new Livre("HTML et CSS", "Jon Duckett", 2018, false),
    new Livre("React", "Alex Banks", 2021, true),
    new Livre("PHP", "Rasmus Lerdorf", 2017, false)
];
console.log(nomBibliotheque);
afficherMessage("Bienvenue dans notre bibliotheque !");
const descriptions = livres.map(livre => livre.description());
console.log("Descriptions :", descriptions);
const livresDisponibles = livres.filter(livre => livre.disponible === true);
console.log("Livres disponibles :", livresDisponibles);
const livreRecherche = livres.find(livre => livre.titre === "React");
console.log("Livre recherche :", livreRecherche);