const evenements = [
    {
        titre: "Hackathon Web",
        ville: "Rabat",
        capacite: 50,
        participants: [
            { nom: "Sara", age: 22, confirme: true },
            { nom: "Omar", age: 25, confirme: false },
            { nom: "Imane", age: 21, confirme: true }
        ]
    },
    {
        titre: "Data Challenge",
        ville: "Casablanca",
        capacite: 30,
        participants: [
            { nom: "Yassine", age: 24, confirme: true },
            { nom: "Nadia", age: 27, confirme: true }
        ]
    }
];
const { titre, ville } = evenements[0];
console.log(`Evenement : ${titre}, Ville : ${ville}`);
evenements.forEach(({ titre, participants }) => {

    const participantsConfirmes = participants.filter(
        participant => participant.confirme === true
    );

    const noms = participantsConfirmes.map(
        participant => participant.nom
    );

    console.log(`${titre} :`, noms);
});
evenements.forEach(({ titre, capacite, participants }) => {

    const statut = participants.length < capacite
        ? "Inscription ouverte"
        : "Événement complet";

    console.log(`${titre} : ${statut}`);
});
const nouveauxParticipants = [
    ...evenements[0].participants,
    { nom: "Hassan", age: 23, confirme: true }
];

console.log("Nouveaux participants :", nouveauxParticipants);

console.log("Liste originale :", evenements[0].participants);
const chercherParticipant = (nom) => {

    return evenements
        .flatMap(evenement => evenement.participants)
        .find(participant => participant.nom === nom);
};
console.log("Participant recherche :", chercherParticipant("Hassan"));