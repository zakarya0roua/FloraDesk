

export const  dashBoard = (plants) => {
    const totalReferences = document.querySelector("#total-references")
    const totalQuantity = document.querySelector("#total-quantity")
    const totalValue = document.querySelector("#total-value")
    const totalCritical = document.querySelector("#total-critical")

    totalReferences.textContent = plants.length
    const total = plants.reduce((acc, plant) => acc + plant.quantity, 0)
    totalQuantity.textContent = `${total} plantes`
    const stockTotal = plants.reduce((acc, plant) => acc + (plant.price * plant.quantity), 0)
    totalValue.textContent = `${stockTotal} DH`
    const stockFilter = plants.filter((p) => p.quantity <= 5)
    totalCritical.textContent = stockFilter.length

}