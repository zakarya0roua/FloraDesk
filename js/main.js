import { getPlants, allPlants } from "./plants.js";
import { affichageContainer, modifCard } from "./affichage.js";
import { formvalide } from "./validation.js";


async function initApp() {
    const tousPlants = await getPlants()
    tousPlants.forEach((plant) => {
        affichageContainer(plant)
    })
}
initApp()

const plantForm = document.querySelector("#plant-form")

const plantName = document.querySelector("#plant-name")
const plantScientificName = document.querySelector("#plant-scientific-name")
const plantCategory = document.querySelector("#plant-category")
const plantExposition = document.querySelector("#plant-exposition")
const plantQuantity = document.querySelector("#plant-quantity")
const plantPrice = document.querySelector("#plant-price")
const plantImage = document.querySelector("#plant-image")

let idModif = null;

plantForm.addEventListener("submit", (event) => {
    event.preventDefault()

    const valider = formvalide(plantName.value, plantScientificName.value, plantCategory.value, plantExposition.value, plantQuantity.value, plantPrice.value, plantImage.value)
    
    if (!valider) return
    
    document.querySelector("#submit-btn").textContent = "Ajouter la plante"

    if (idModif) {

        const findPlant = allPlants.find((f) => f.id === idModif)
        if (!findPlant) return

        
        findPlant.name = plantName.value
        findPlant.scientificName = plantScientificName.value
        findPlant.category = plantCategory.value
        findPlant.exposition = plantExposition.value
        findPlant.quantity = Number(plantQuantity.value)
        findPlant.price = Number(plantPrice.value)
        findPlant.image = plantImage.value
        
        modifCard()
        
    } else {
        const newId = crypto.randomUUID()
        const objPlant = {
            id: newId,
            name: plantName.value,
            scientificName: plantScientificName.value,
            category: plantCategory.value,
            exposition: plantExposition.value,
            quantity: Number(plantQuantity.value),
            price: Number(plantPrice.value),
            image: plantImage.value,
        }
        
        
        allPlants.unshift(objPlant)
        
        affichageContainer(objPlant)
        
    }
    idModif = null
    
    plantForm.reset()
})

const plantsContainer = document.querySelector("#plants-container")
plantsContainer.addEventListener("click", (event) => {
    
    const btnClick = event.target.closest(".btn-modifier")
    if (btnClick === null) return
    
    idModif = btnClick.dataset.id
    
    const findPlant = allPlants.find((f) => f.id === idModif)
    if (!findPlant) return
    
    document.querySelector("#submit-btn").textContent = "Enregistrer les modifications"
    plantName.value = findPlant.name
    plantScientificName.value = findPlant.scientificName
    plantCategory.value = findPlant.category
    plantExposition.value = findPlant.exposition
    plantQuantity.value = findPlant.quantity
    plantPrice.value = findPlant.price
    plantImage.value = findPlant.image

})
