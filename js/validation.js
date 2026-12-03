
export const formvalide = (plantName, plantScientificName, plantCategory, plantExposition, plantQuantity, plantPrice, plantImage) => {
    const nameError = document.querySelector("#name-error")
    const nameScientifiqueError = document.querySelector("#name-scientifique-error")
    const categoryError = document.querySelector("#category-error")
    const expositionError = document.querySelector("#exposition-error")
    const quantityError = document.querySelector("#quantity-error")
    const priceError = document.querySelector("#price-error")
    const imageError = document.querySelector("#image-error")

    nameError.textContent = ""
    nameScientifiqueError.textContent =  ""
    categoryError.textContent = ""
    expositionError.textContent = ""
    quantityError.textContent = ""
    priceError.textContent = ""
    imageError.textContent = ""

    if (plantName.trim() === "") {
        nameError.textContent = "le nom est vide"
        return false
    }
    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    if (!nameRegex.test(plantName)) {
        nameError.textContent = "Le nom contient des caractères invalides !";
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
    if (plantQuantity.trim() === "" || Number.isNaN(Number(plantQuantity)) 
            || Number(plantQuantity) < 0 || !Number.isInteger(Number(plantQuantity))) {
        quantityError.textContent = "entre un nomber de quantity positive !"
        return false
    }
    if (plantPrice.trim() === "" || Number.isNaN(Number(plantPrice))
            || Number(plantPrice) < 0) {
        priceError.textContent = "entre un nomber de price positive !"
        return false
    }
    try{
        if(plantImage.trim() !== ""){
            const url = new URL(plantImage)
            if(url.protocol !== "http:" && url.protocol !== "https:"){
                throw new Error("Entre URL se la forme http: ou https:")
            }
        }
        
    }catch(error){
        imageError.textContent = `Error cette image et introvable`
        return false
    }

    return true
} 