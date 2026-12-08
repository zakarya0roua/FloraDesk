import { allPlants } from "./plants.js";

const plantsContainer = document.querySelector("#plants-container")
const affichageContainer = (plant) => {

    const divprancipale = document.createElement("div")
    const img = document.createElement("img")
    const nom = document.createElement("h1")
    const scientificName = document.createElement("h2")
    const category = document.createElement("p")
    const exposition = document.createElement("p")
    const quantity = document.createElement("p")
    const price = document.createElement("p")
    const btnModif = document.createElement("button")
    const btnSuppr = document.createElement("button")


    divprancipale.classList.add("cards","bg-white", "rounded-2xl", "shadow-md", "overflow-hidden", "p-4", "flex", "flex-col", "gap-3")
    img.classList.add("w-full", "h-48", "object-cover", "rounded-xl")
    nom.classList.add("text-xl", "font-bold", "text-gray-800")
    scientificName.classList.add("text-sm", "italic", "text-gray-500")
    category.classList.add("category","text-sm", "text-emerald-700", "font-semibold")
    exposition.classList.add("text-sm", "text-gray-600")
    quantity.classList.add("text-sm", "text-gray-700")
    price.classList.add("price","text-lg", "font-bold", "text-emerald-600")
    btnModif.classList.add("btn-modifier", "bg-emerald-600", "hover:bg-emerald-700", "text-white", "font-semibold", "px-4", "py-2", "rounded-xl", "transition", "duration-200", "cursor-pointer", "shadow-sm")
    btnSuppr.classList.add("btn-supprimer", "bg-red-700", "hover:bg-red-500", "text-white", "font-semibold", "px-4", "py-2", "rounded-xl", "transition", "duration-200", "cursor-pointer", "shadow-sm")

    btnModif.dataset.id = plant.id
    btnSuppr.dataset.id = plant.id
    divprancipale.id = `plant-${plant.id}`

    // if stock <= 5
    const stockCritique = document.createElement("span")
    stockCritique.classList.add("bg-red-100", "text-red-700", "text-xs", "font-bold", "px-1", "rounded-full", "w-fit")
    stockCritique.textContent = `${plant.quantity} ⚠️ Stock critique`


    img.src = plant.image
    nom.textContent = plant.name
    scientificName.textContent = plant.scientificName
    category.textContent = plant.category
    exposition.textContent = plant.exposition
    quantity.textContent = plant.quantity
    price.textContent = `${plant.price} DH`
    btnModif.textContent = "✏️ Modifier"
    btnSuppr.textContent = "🗑️ Supprimer"

    divprancipale.append(
        img, nom, scientificName, category, exposition,
        (plant.quantity <= 5) ? stockCritique : quantity,
        price, btnModif, btnSuppr
    )

    plantsContainer.append(divprancipale)
}


export const modifCard = (plants) => {
    plantsContainer.innerHTML = ""
    if (plants === undefined) plants = allPlants
    if (plants.length === 0) {
        plantsContainer.innerHTML = `<p class="col-span-full text-center text-gray-500">Aucune plante trouvée.</p>`
        return
    }
    plants.forEach((pla) => {
        affichageContainer(pla)
    })
}