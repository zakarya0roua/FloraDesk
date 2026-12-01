
export const formvalide = (plantName, plantScientificName, plantCategory, plantExposition, plantQuantity, plantPrice, plantImage) => {
    const nameError = document.querySelector("#name-error")
    const nameScientifiqueError = document.querySelector("#name-scientifique-error")
    const categoryError = document.querySelector("#category-error")
    const expositionError = document.querySelector("#exposition-error")
    const quantityError = document.querySelector("#quantity-error")
    const priceError = document.querySelector("#price-error")
    const imageError = document.querySelector("#image-error")
    if (plantName.trim() === "") {
        nameError.textContent = "le nom est vide"
        return false
    }
    if (plantScientificName.trim() === "") {
        nameScientifiqueError.textContent = "le name scientifique est vide"
        return false
    }
    if (!plantCategory) {
        categoryError.textContent = "choise un category"
        return false
    }
    if (!plantExposition) {
        expositionError.textContent = "choise un exposition"
        return false
    }
    if (plantQuantity.trim() === "" || Number.isNaN(Number(plantQuantity)) || Number(plantQuantity) < 0) {
        quantityError.textContent = "entre un nomber de quantity positive !"
        return false
    }
    if (plantPrice.trim() === "" || Number.isNaN(Number(plantPrice)) || Number(plantPrice) < 0) {
        priceError.textContent = "entre un nomber de price positive !"
        return false
    }
    if (plantImage.trim() === "") {
        imageError.textContent = "image introvable !"
        return false
    }
    return true

} 