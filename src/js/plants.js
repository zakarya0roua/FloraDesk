import axios from "axios"

export let allPlants = []
export const getPlants = async () => {
    try {
        const response = await axios.get(`${import.meta.env.BASE_URL}data/plants.json`)     
        allPlants = response.data.plants
        return allPlants
    } catch (error) {
        console.error(error)
    }
}