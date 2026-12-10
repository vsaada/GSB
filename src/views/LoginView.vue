<template>
    <div>
        <!-- Bannière d'erreur cachée par défaut (erreur = false) -->
        <div v-if="erreur" class="banniere-erreur">
            Erreur d’authentification
        </div>

        <h1>GSB</h1>
        <h3>Identifiez-vous</h3>
        
        <!-- @submit.prevent empêche le rechargement et appelle getLogin -->
        <form @submit.prevent="getLogin">
            <p>
                <label>Login : </label>
                <input type="text" v-model="login"/>
            </p>
            <p>
                <label>Mot de passe : </label>
                <input type="password" v-model="mdp"/>
            </p>
            <button type="submit">Connexion</button>
            
            <!-- Messages de retour demandés -->
            <p v-if="succes" style="color: green;">Succès</p>
            <p v-if="erreur" style="color: red;">Erreur</p>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue'
//Importation et initialisation du store
import { useGsStore } from '@/stores/gsbStore'
const store = useGsStore()

const login = ref('')
const mdp = ref('')
const erreur = ref(false)
const succes = ref(false)

//Méthode qui va être appelée au clic sur le bouton

const getLogin = async () => {
    try{
        //On appelle l'action du store
        const data = await store.loginVisiteur(login.value, mdp.value);

        //Vérification de la réponse
        if (data && data.id){
            succes.value = true;
            erreur.value = false;
        
        }else{
            succes.value = false;
            erreur.value = true;
        }
    } catch{
        //en cas d'erreur de connexion au serveur
        succes.value = false;
        erreur.value = true;
    }
}
</script>

