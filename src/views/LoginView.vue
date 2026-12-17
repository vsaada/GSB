
<template>
    <div>
        <!-- Bannière d'erreur -->
        <div v-if="erreur" class="banniere-erreur">
            Erreur d’authentification
        </div>

        <h1>GSB</h1>
        <h3>Identifiez-vous</h3>

        <!-- Formulaire de connexion -->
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

            <!-- Messages de retour -->
            <p v-if="succes" style="color: green;">
                Succès
            </p>

            <p v-if="erreur" style="color: red;">
                Erreur
            </p>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// Importation du store Pinia
import { useGsStore } from '@/stores/gsbStore'

const store = useGsStore()
const router = useRouter()

// Variables du formulaire
const login = ref('')
const mdp = ref('')
const erreur = ref(false)
const succes = ref(false)

// Méthode de connexion
const getLogin = async () => {
    try {
        // Appel du store
        const data = await store.loginVisiteur(login.value, mdp.value)

        // Vérification de la connexion
        if (data && data.id) {
            succes.value = true
            erreur.value = false

            // Redirection vers la page d'accueil
            router.push('/accueil')

        } else {
            succes.value = false
            erreur.value = true
        }

    } catch (error) {
        // En cas d'échec
        succes.value = false
        erreur.value = true
    }
}
</script>
