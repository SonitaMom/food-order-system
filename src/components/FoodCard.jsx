import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import StarIcon from "@mui/icons-material/Star";
import "../styles/cart.css";
import { useCart } from "./CartContext";
import Modal from "react-bootstrap/Modal";
import { useState } from "react";

//Icon
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ControlPointIcon from "@mui/icons-material/ControlPoint";

function FoodStatus({ available }) {
  if (available) {
    return <span className="status available">Availible</span>;
  } else {
    return <span className="status sold-out">Sold out</span>;
  }
}
function FoodCard({ food }) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const liked = isFavorite(food.id);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleOpen = () => setShowConfirm(true);
  const handleClose = () => setShowConfirm(false);

  const handleConfirm = () => {
    addToCart(food);
    setShowConfirm(false);
  };

  return (
    <>
      <Card className="d-flex align-items-center justify-content-between menu-card">
        <Card.Img src={food.image} className="food-image" />

        <Card.Body>
          <div className="d-flex align-items-center justify-content-between food-rating">
            <FoodStatus available={food.available} />
            <div className="d-flex align-items-center gap-1">
              <StarIcon value={Number(food.rating) || 0} precision ={0.5} readonly size="small" max={1} className="star-icon"/>
              <span>{Number(food.rating || 0).toFixed(1)}</span>
              <button
                className="fav-btn"
                onClick={() => toggleFavorite(food.id)}
                aria-label={
                  liked ? "Remove from favorites" : "Add to favorites"
                }
              >
                {liked ? (
                  <FavoriteIcon className="fav-on" />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </button>
            </div>
          </div>

          <Card.Title className="food-name">{food.name}</Card.Title>
          <Card.Text className="food-desc">{food.description}</Card.Text>

          <div className="d-flex align-items-end justify-content-between">
            <span>${Number(food.price).toFixed(2)}</span>
            <button
              disabled={!food.available}
              onClick={handleOpen}
              title={food.available ? "Add to cart" : "Sold out"}
              className={`order-btn ${food.available ? "available-btn" : "unavailable-btn"}`}
            >
              {food.available ? "Available" : "Unavailable"}
            </button>
          </div>
        </Card.Body>
      </Card>

      {/* Show the modal for the confirmation  */}
      <Modal show={showConfirm} onHide={handleClose} centered >
        <Modal.Body  className="confirm-modal">
          <Modal.Title className="pb-3">Confirm order</Modal.Title>
          Add <strong>{food.name}</strong>(${Number(food.price).toFixed(2)}) to
          your cart?
          <div className="confirm-card-btns d-flex align-items-center justify-content-center gap-3 pt-3">
            <Button  onClick={handleClose}>
              Cancel
            </Button>
            <Button  onClick={handleConfirm}>
              Confirm
            </Button>
          </div>
        </Modal.Body>

  
      </Modal>
    </>
  );
}

export default FoodCard;
