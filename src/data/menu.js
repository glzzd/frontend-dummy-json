import { Book, ChartArea, ChartBarBig, Dog, LayoutDashboard, Menu, Notebook, Package, Phone, Settings, ShoppingBasket, User } from "lucide-react";

const menu = [
    {
        title: "Məlumat lövhəsi",
        path:"/",
        icon: ChartBarBig
    },
    {
        title: "Məhsullar",
        path:"/products",
        icon: Package
    },
    {
        title: "Mənim hesabım",
        path:"/profile",
        icon: User
    },
    {
        title: "Parametrlər",
        path:"/settings",
        icon: Settings
    },
    {
        title: "Retseptlər",
        path:"/recipes",
        icon: Notebook
    },
    {
        title: "Səbətim",
        path:"/cart",
        icon: ShoppingBasket
    },
]

export default menu;
