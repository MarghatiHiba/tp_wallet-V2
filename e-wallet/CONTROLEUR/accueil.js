// ILISI Wallet - page d'accueil
import {operations} from "../MODELE/data.js";
const user= JSON.parse(sessionStorage.getItem("clientcourant"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire=document.querySelector("#titulaire"); 
titulaire.textContent=user.nom+ " " + user.prenom;
const solde=document.querySelector("#solde");
const select_devise = document.querySelector("#devise");
const devise_affichee = document.querySelector("#devise-affichee");
devise_affichee.textContent = select_devise.value;
solde.textContent=user.solde ;
const cercle=document.querySelector(".avatar");
cercle.textContent=user.nom.charAt(0)+ user.prenom.charAt(0);
const small_titulaire=document.querySelector("#nom-titulaire");
small_titulaire.textContent=user.nom+ " " + user.prenom;
// depots, retraits et operations
let depots = 0;
let retraits = 0;
let nombre = 0;
let liste = operations(user.id);
for (let operation of liste) {

    if (operation.type === "Dépôt" ||
        operation.type === "Virement reçu") {
        depots += operation.montant;
    }

    else if (operation.type === "Retrait" ||
             operation.type === "Paiement" ||
             operation.type === "Virement envoyé") {
        retraits += operation.montant;
    }

    nombre++;
}
let nouveauSolde = depots - retraits;
solde.textContent = nouveauSolde;

solde.textContent = nouveauSolde;
const totalDepots = document.querySelector("#total-depots");
const totalRetraits = document.querySelector("#total-retraits");
const nbOperations = document.querySelector("#nb-operations");
totalDepots.textContent = depots;
totalRetraits.textContent = retraits;
nbOperations.textContent = nombre;
const total=document.querySelector("#total");
total.textContent = nouveauSolde ;
let btn_deconnexion=document.querySelector("#btn-deconnexion"); 
btn_deconnexion.addEventListener("click",()=>{
     sessionStorage.removeItem("clientcourant");
     window.location.href="index.html";

}); 


