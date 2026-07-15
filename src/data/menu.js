import { ChartArea, ChartBarBig, Dog, LayoutDashboard, Package, Phone, Settings, User } from "lucide-react";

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
        icon: Dog
    }
]

export default menu;
