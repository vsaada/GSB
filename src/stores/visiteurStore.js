import { defineStore } from 'pinia'
import DataService from '@/services/DataService'

export const useVisiteurStore = defineStore('visiteur', {
  state: () => ({
    visiteur: null
  }),
  actions: {
    async loginVisiteur(login, mdp) {
      try {
        // On appelle directement DataService sans faire 'new'
        const data = await DataService.getVisiteur(login, mdp)
        
        if (!data || data.length === 0) {
          throw new Error("Identifiants incorrects")
        }
        
        this.visiteur = data
        return data
      } catch (error) {
        this.visiteur = null
        throw error
      }
    }
  }
})