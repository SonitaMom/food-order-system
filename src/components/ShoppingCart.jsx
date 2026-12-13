import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import CartItem from "./CartItem";
import Container from "react-bootstrap/Container";
import "../styles/shopping_card.css";
import { DELIVERY_FEE } from "../data/foods";


function ShoppingCart() {
  const { cart, updateQty, removeFromCart, subtotal } = useCart();
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const grand = subtotal + DELIVERY_FEE;

  if (cart.length === 0) {
    return (
      <div className="container cart-page-empty">
        <div className="empty-shopping-card">
          <h4>Your cart is empty</h4>
          <Link to="/" className="btn btn-primary mt-3">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Container className="cart-page">
      <Link to="/" className="continue-link">
        ‹ Continue shopping
      </Link>

      <h2 className="cart-title">
        Shopping Cart <small className="text-muted">· {totalQty} items</small>
      </h2>

      <div className="cart-grid">
        <div className="cart-box">
          <div className="cart-box-head">
            <span>YOUR DISHES</span>
            <span>
              Total Quantity: <strong>{totalQty}</strong>
            </span>
          </div>
          <div className="p-3">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQty={updateQty}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        </div>

        <div className="cart-box summary">
          <h5 className="sumarry-title">Order Summary</h5>
          <div className="row-line">
            <span>Total Quantity</span>
            <span>{totalQty}</span>
          </div>
          <div className="row-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="row-line">
            <span>Delivery Fee</span>
            <span>${DELIVERY_FEE.toFixed(2)}</span>
          </div>
          <hr />
          <div className="row-line grand">
            <strong>Grand Total</strong>
            <span>${grand.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default ShoppingCart;
