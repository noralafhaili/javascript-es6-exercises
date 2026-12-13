const employes = [
    {
        nom: "Rami",
        poste: "Développeur",
        salaire: 9000,
        adresse: {
            ville: "Rabat",
            quartier: "Agdal"
        }
    },
    {
        nom: "Fatihi",
        poste: "Designer",
        salaire: 7500,
        adresse: {
            ville: "Salé",
            quartier: "Hay Salam"
        }
    },
    {
        nom: "Chakib",
        poste: "Manager",
        salaire: 12000,
        adresse: {
            ville: "Rabat",
            quartier: "Souissi"
        }
    }
];
employes.forEach(({ nom, poste, adresse: { ville } }) => {
    console.log(`Nom : ${nom}, Poste : ${poste}, Ville : ${ville}`);
});
const noms = employes.map(employe => employe.nom);
console.log("Les noms :", noms);
const salaires = employes.filter(employe => employe.salaire > 8000);
console.log("Employes avec salaire > 8000 :", salaires);
const manager = employes.find(employe => employe.poste === "Manager");
console.log("Premier Manager :", manager);
console.log(`L'employe ${employes[0].nom} est ${employes[0].poste} et gagne ${employes[0].salaire} DH.`);
const nouveauProfil = {
    ...employes[0],
    salaire: 10000
};

console.log("Profil original :", employes[0]);
console.log("Nouveau profil :", nouveauProfil);