import api from "./axios"

export const  getDashboardData = async () => {

    // const products = await api.get("/products")
    // const users = await api.get("/users")
    // const carts = await api.get("/carts")

    const [products, users, carts] = await Promise.all([
        api.get("/products"),
        api.get("/users"),
        api.get("/carts")
    ])

    return {
        products: products.data,
        users: users.data,
        carts: carts.data

    }
}