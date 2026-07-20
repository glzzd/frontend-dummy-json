import api from "./axios";




export const getRecipes = async ({limit = 12, skip=0, search=""}) => {

    let url = `recipes?limit=${limit}&skip=1${skip}`
    if (search.trim()){
        url = `/recipes?q=${search}&limit=${limit}&skip=1${skip}`
    }

    const response = await api.get(url)
    return response.data

  };

  export const getRecipeById = async (id) => {
    const response = await api.get(`/recipes/${id}`)
    return response.data
}