import { getPlants, allPlants } from "./plants.js";
import { affichageContainer } from "./affichage.js";
import { formvalide } from "./validation.js";


async function initApp() {
    const tousPlants = await getPlants()
    tousPlants.forEach((plant) => {
        affichageContainer(plant)
    })
}
initApp()

const plantForm = document.querySelector("#plant-form")

plantForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const plantName = document.querySelector("#plant-name").value
    const plantScientificName = document.querySelector("#plant-scientific-name").value
    const plantCategory = document.querySelector("#plant-category").value
    const plantExposition = document.querySelector("#plant-exposition").value
    const plantQuantity = document.querySelector("#plant-quantity").value
    const plantPrice = document.querySelector("#plant-price").value
    const plantImage = document.querySelector("#plant-image").value

    const valider = formvalide(plantName, plantScientificName, plantCategory, plantExposition, plantQuantity, plantPrice, plantImage)

    if(!valider) return

    const newId = crypto.randomUUID()

    const objPlant = {
        id: newId,
        name: plantName,
        scientificName: plantScientificName,
        category: plantCategory,
        exposition: plantExposition,
        quantity: Number(plantQuantity),
        price: Number(plantPrice),
        image: plantImage,
    }
    allPlants.unshift(objPlant)

    affichageContainer(objPlant)
    plantForm.reset()
})