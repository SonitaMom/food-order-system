import { useState } from "react";
import FoodCard from "./FoodCard";
import { initialFoods } from "../data/foods";
import "../styles/menu.css";
import Container from "@mui/material/Container";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import NoFoodIcon from '@mui/icons-material/NoFood';
import SearchBar from "./SearchBar";
import { useCart } from "./CartContext";
import Footer from "./Footer";

function FoodMenu({ foods = [] }) {
  const [search, setSearch] = useState("");
  const { isFavorite } = useCart();
  const [category, setCategory] = useState("All");

  //search filter by name
  const filterFoods = foods.filter((food) => {
    const matchSearch = food.name.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      (category === "Favorites"
        ? isFavorite(food.id)
        : food.category === category);

    return matchSearch && matchCategory;
  });
  return (
    <>
   
    <Container className="menu-page">
      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />
      {filterFoods.length === 0 ? (
        <p className="no-data">
          {category === "Favorites" ? (
            <div className="favorite-empty">
              <div className="favorite-empty-card">
                <ShoppingCartCheckoutIcon className="icon"/>
              </div>
              <p>No favorites yet. Tap the heart on a dish to add one.</p>
            </div>
          ) : (
            <div className="favorite-empty">
              <div className="favorite-empty-card">
                <NoFoodIcon className="icon"/>
              </div>
              <p>No food has been found.</p>
            </div>
          )}
        </p>
      ) : (
        <div className="food-grid">
          {filterFoods.map((food) => {
            return <FoodCard key={food.id} food={food} />;
          })}
        </div>
      )}
      
    </Container>
    <Footer/>
     </>
  );
}

export default FoodMenu;
