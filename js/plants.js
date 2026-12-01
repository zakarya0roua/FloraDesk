
export let allPlants = []
export const getPlants = async () => {
    try{
        const response = await axios.get("./data/plants.json")
        allPlants = response.data.plants
        return allPlants
    }catch(error){
        console.log(error)
    }
}