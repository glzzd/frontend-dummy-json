import api from "./axios"

export const getProducts = async ({limit = 12, skip=0, search=""}) => {
    let url = `/products?limit=${limit}&skip=1${skip}`

    if (search.trim()){
        url = `/products?q=${search}&limit=${limit}&skip=1${skip}`
    }

    const response = await api.get(url)
    return response.data


}

export const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`)
    return response.data
}