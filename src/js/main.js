import { getPlants, allPlants } from "./plants.js";
import { modifCard } from "./affichage.js";
import { formvalide } from "./validation.js";
import { dashBoard } from "./dashboard.js"
import { weatherMeto } from "./weather.js";
import { searchPlants, filterByCategory, sortPlants } from "./filter.js"


async function initApp() {
    const tousPlants = await getPlants()
    renderPlants()
    dashBoard(tousPlants)

    cat("Aromatique")
}
initApp()

// filtration
const searchInput = document.querySelector("#search")
const categoryInput = document.querySelector("#category")
const sortIput = document.querySelector("#sort")

function renderPlants() {
    let resultat = allPlants
    resultat = searchPlants(resultat, searchInput.value)
    resultat = filterByCategory(resultat, categoryInput.value)
    resultat = sortPlants(resultat, sortIput.value)

    modifCard(resultat.slice(0, 12))
}

searchInput.addEventListener("input", (event) => {
    renderPlants()
})
categoryInput.addEventListener("change", (event) => {
    renderPlants()
})
sortIput.addEventListener("change", (event) => {
    renderPlants()
})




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
        renderPlants()
        dashBoard(allPlants)

        const card = document.getElementById(`plant-${idModif}`)
        card?.scrollIntoView({ behavior: "smooth", block: "center" })
        card?.classList.add("ring-2", "ring-emerald-500")
        setTimeout(() => card?.classList.remove("ring-2", "ring-emerald-500"), 2000)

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
        dashBoard(allPlants)
        renderPlants()

    }
    idModif = null

    plantForm.reset()
})

const plantsContainer = document.querySelector("#plants-container")
plantsContainer.addEventListener("click", (event) => {

    const btnClickMode = event.target.closest(".btn-modifier")
    if (btnClickMode === null) return

    idModif = btnClickMode.dataset.id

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

    // pur scroll  
    document.querySelector("#formulaire").scrollIntoView({ behavior: "smooth" })
    plantName.focus({ preventScroll: true })

})

plantsContainer.addEventListener("click", (e) => {
    const btnClickSupp = e.target.closest(".btn-supprimer")
    if (!btnClickSupp) return
    const idSupp = btnClickSupp.dataset.id
    if (!confirm("Voulez-vous vraiment supprimer cette plante ?")) return
    const fin = allPlants.findIndex((s) => s.id === idSupp)
    if (fin < 0) return

    allPlants.splice(fin, 1)
    dashBoard(allPlants)

    renderPlants()
})


// meto

const ville = document.querySelector("#city")
const btnWeather = document.querySelector("#weather-btn")

btnWeather.addEventListener("click", () => {
    if (ville.value.trim() === "") return
    weatherMeto(ville.value)
})

// 

function cat(category){
    const dd = allPlants.filter((pla) => {
        return (
            pla.category.toLowerCase().trim() === category.toLowerCase().trim()
        )
    })

    console.log(dd.length)
}
