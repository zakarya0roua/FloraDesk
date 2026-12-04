
export const searchPlants = (plants, serch) => {

    if(serch === undefined || serch.trim() === "") return plants

    const resultatSerch = plants.filter((p) => {
       return (
            p.name.trim().toLowerCase().includes(serch.trim().toLowerCase())
                || p.scientificName.toLowerCase().includes(serch.trim().toLowerCase())
            )
    })
    
    return resultatSerch
}

export const filterByCategory = (plants, category) => {
    if(category === "") return plants
    const resultatCategory = plants.filter((p) => {
        return (
           category === "all" || p.category === category
        )
    })
    return resultatCategory
}

export const sortPlants = (plants, sortType) => {

    const A_Z = [...plants].sort((p1, p2) => p1.name.trim().toLowerCase().localeCompare(p2.name.trim().toLowerCase()))
    const Z_A = [...plants].sort((p1, p2) => p2.name.trim().toLowerCase().localeCompare(p1.name.trim().toLowerCase()))
    
    const grondNum = [...plants].sort((p1, p2) => p1.price - p2.price)
    const petiteNum = [...plants].sort((p1, p2) => p2.price - p1.price)

    const quantityGron = [...plants].sort((p1, p2) => p2.quantity - p1.quantity)

    if(sortType === "name-asc"){
        return A_Z
    }
    if(sortType === "name-desc"){
        return Z_A
    }
    if(sortType === "price-asc"){
        return grondNum
    }
    if(sortType === "price-desc"){
        return petiteNum
    }

    if(sortType === "quantity"){
        return quantityGron
    }

    return plants
}