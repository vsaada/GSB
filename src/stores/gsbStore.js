import { defineStore, } from "pinia"
import { ref } from 'vue'
import DataService from '@/services/DataService'

//Import de notre DataService, pour consommer l'API
const dataService = new DataService()

export const useGsStore = defineStore('gsb', () => {
    //--- STATE (Données globales & Affichage) ---
    const utilisateur = ref({})

    async function loginVisiteur(unLogin, unMdp) {
        const data = await dataService.getVisiteur(unLogin,unMdp)
        utilisateur.value = data
        return data
    }
    return {utilisateur, loginVisiteur}
})