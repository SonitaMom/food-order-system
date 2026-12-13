import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Badge from "react-bootstrap/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import Brightness3Icon from "@mui/icons-material/Brightness3";
import ModeNightIcon from "@mui/icons-material/ModeNight";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Link, useLocation } from "react-router-dom";
import "../styles/navbar.css";

import { useState, useEffect } from "react";
import { useCart } from "./CartContext";

function NavbarApp() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const { navitems } = useLocation();

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary" fixed="top">
      <Container className="d-flex align-items-center justify-content-between">
        <Navbar.Brand href="#">
          <img
            className="brand-logo"
            src="/logo/food-order-logo.svg"
            alt="Food Order"
          />
        </Navbar.Brand>

        <Nav className="desktop-nav" activeKey={navitems}>
          <Nav.Link as={Link} to="/" eventKey="/" className="menus">
            Food Menu
          </Nav.Link>
          <Nav.Link as={Link} to="/orders" eventKey="/orders" className="menus">
            Order History
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/checkout"
            eventKey="/checkout"
            className="menus"
          >
            Checkout
          </Nav.Link>
        </Nav>

        <Nav className="phone-nav">
          <Nav.Link
            as={Link}
            to="/"
            eventKey="/"
            className="menus"
            aria-label="Food Menu"
          >
            <RestaurantMenuIcon />
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/orders"
            eventKey="/orders"
            className="menus"
            aria-label="Order History"
          >
            <BorderColorIcon />
          </Nav.Link>
          <Nav.Link
            as={Link}
            to="/checkout"
            eventKey="/checkout"
            className="menus"
          >
            <ShoppingCartCheckoutIcon />
          </Nav.Link>
        </Nav>

        <div className="d-flex align-items-center gap-3">
          <Nav.Link
            as={Link}
            to="/shopping-card"
            eventKey="/shopping-card"
            className="position-relative d-flex align-items-center p-0"
            aria-label="Cart"
          >
            <span className="cart-icon-wrap d-inline-flex align-items-center p-0">
              <ShoppingCartIcon />
              {cartCount > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle cart-badge"
                >
                  {cartCount}
                </Badge>
              )}
            </span>
          </Nav.Link>

          <button onClick={toggleTheme} className="mode-change">
            {theme === "light" ? (
              <div className="d-flex align-items-center gap-2">
                <span className="dark-mode">Dark</span>
                <ModeNightIcon className="mode-icon-change"/>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span className="light-mode">Light</span>
                <LightModeIcon className="mode-icon-change"/>
              </div>
            )}
          </button>
        </div>
      </Container>
    </Navbar>
  );
}

export default NavbarApp;
