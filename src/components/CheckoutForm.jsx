import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { Button, Container, Form } from "react-bootstrap";
import "../styles/checkOut.css";
import Footer from "./Footer";
import { DELIVERY_FEE } from "../data/foods";

// Set the validation for each input
const customerForm = {
  name: "",
  phone: "",
  address: "",
  payment: "",
  note: "",
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Customer name is required.";
  }

  const phone = values.phone.replace(/[\s-]/g, "");
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^(\+855|0)\d{8,9}$/.test(phone)) {
    errors.phone =
      "Enter a valid phone number (e.g. 012345678 or +85512345678).";
  }

  if (!values.address.trim()) {
    errors.address = "Delivery address is required.";
  }
  if (!values.payment) {
    errors.payment = "Please choose the payment method.";
  }

  return errors;
}

function CheckoutForm() {
  const { cart, subtotal, placeOrder } = useCart();

  const [form, setForm] = useState(customerForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const fee = subtotal > 0 ? DELIVERY_FEE : 0;
  const grand = subtotal + fee;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const newOrder = placeOrder({ ...form, fee, total: grand });
      setOrder(newOrder);
    }
  };

  // Order success
  if (order) {
    return (
      <Container className="order-confirmed-page">
        <div className="card-check p-5">
          <p>Order Confirmed</p>
          <h2>Thank you, {order.customer.name}!</h2>

          <h5>
            Order Number : <strong>{order.orderNumber}</strong>
          </h5>
          <p>Payment : {order.customer.payment}</p>

          <p>Subtotal : ${order.subtotal.toFixed(2)}</p>
          <p>Delivery Fee : ${order.fee.toFixed(2)}</p>
          <p>Total : ${order.total.toFixed(2)}</p>
          <div className="d-flex align-items-center justify-content-center gap-3 btns flex-wrap">
            <Button as={Link} to="/" className="primary btn-confirm">
              Back to Menu
            </Button>
            <Button as={Link} to="/orders" className="danger btn-confirm">
              View order history
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  // if the order is empty cannot check out
  if (cart.length === 0) {
    return (
      <Container className="order-confirmed-page">
        <div className="empty-card">
          <h4>Your cart is empty. Add some food before checkout.</h4>
          <Button as={Link} to="/" className="primary">
            Browse Menu
          </Button>
        </div>
      </Container>
    );
  }

  // Check the form
  return (
    <>
      <Container className="check-out-page">
        <Link to="/shopping-card" className="continue-link">
          ‹ Back to shopping cart
        </Link>
        <h2>Checkout</h2>

        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group controlId="name">
            <Form.Label>Customer Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
            />

            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="phone">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="012 345 678"
              isInvalid={!!errors.phone}
            />

            <Form.Control.Feedback type="invalid">
              {errors.phone}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="address">
            <Form.Label>Delivery Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="address"
              onChange={handleChange}
              value={form.address}
              isInvalid={!!errors.address}
            />

            <Form.Control.Feedback type="invalid">
              {errors.address}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="payment">
            <Form.Label>Payment Method</Form.Label>
            <Form.Select
              name="payment"
              value={form.payment}
              onChange={handleChange}
              isInvalid={!!errors.payment}
            >
              <option value="">-- Select --</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </Form.Select>

            <Form.Control.Feedback type="invalid">
              {errors.payment}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="note">
            <Form.Label>Order Note (optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="note"
              value={form.note}
              onChange={handleChange}
            />
          </Form.Group>
          <div>Subtotal : ${subtotal.toFixed(2)}</div>
          <div>Delivery Fee : ${fee.toFixed(2)}</div>
          <p>
            <strong>Total: ${grand.toFixed(2)}</strong>
          </p>
          <Button type="submit" className="primary">
            Place Order
          </Button>
        </Form>
      </Container>
      <Footer />
    </>
  );
}

export default CheckoutForm;
