import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PublicRoute from "./PublicRoute";
import PublicLayout from "../layouts/PublicLayout";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import PrivateLayout from "../layouts/PrivateLayout";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Recipes from "../pages/Recipes";
import RecipeDetails from "../pages/RecipesDetails";
import Cart from "../pages/Cart";
import Profile from "../pages/Profile";
import { Settings } from "lucide-react";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          element={
            <PublicRoute>
              <PublicLayout />
            </PublicRoute>
          }
        >
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Private Routes */}
        <Route
          element={
            <ProtectedRoute>
              <PrivateLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
