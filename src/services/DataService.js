
export default class DataService {
    // Fonction qui permet d'authentifier un visiteur
    async getVisiteur(unLogin, unMdp) {
        var params = new URLSearchParams({
            login: unLogin,
            mdp: unMdp
        });

        // Appel de l'API
        var response = await fetch('/api-gsb/connexion?' + params);

        if (!response.ok) {
            throw new Error(`Erreur serveur (${response.status})`);
        }

        var items = await response.json();
        console.log("Visiteur récupéré :", items);
        return items;
    }
}
