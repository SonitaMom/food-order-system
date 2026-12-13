import { useState, useEffect } from "react";
import "react-bootstrap";
import "./App.css";
import NavbarApp from "./components/NavbarApp";
import FoodCard from "./components/FoodCard";
import FoodMenu from "./components/FoodMenu";
import OrderDetails from "./components/OrderDetails";
import OrderList from "./components/OrderList";
import { initialFoods } from "./data/foods";
import { Route, Routes } from "react-router-dom";
import CheckoutForm from "./components/CheckoutForm";
import ShoppingCart from "./components/ShoppingCart";

function App() {
  //search btn

  const [cart, setCart] = useState([]);

  const addToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...food, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <NavbarApp cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<FoodMenu foods={initialFoods} />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/checkout" element={<CheckoutForm />} />
        <Route path="/shopping-card" element={<ShoppingCart />}></Route>
      </Routes>
      {/* <FoodCard/> */}
    </>
  );
}

export default App;
