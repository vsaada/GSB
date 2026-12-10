export default class DataService {
    // Fonction qui va permet d'authentifier un visiteur
    async getVisiteur(unLogin, unMdp) {
        // Je passe ici les paramètres de mon appel à l'API
        var params = new URLSearchParams({
            login: unLogin,
            mdp: unMdp
        });
        // Appel de l'API
        var response = await fetch('http://172.16.61.105/restGSB/connexion?' + params);
        // Récupération de la réponse, et retour des résultats
        var items = await response.json();
        return items;
    }
}