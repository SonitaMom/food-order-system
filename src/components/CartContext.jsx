import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext(null);

//function that use to store the data LocalStorage
function load(key){
  try{
    return JSON.parse(localStorage.getItem(key) || "[]");
  }
  catch{
    return[];
  }
}
export function CartProvider({ children }) {
  const [cart, setCart] = useState(()=> load("cart"));
  const [orders, setOrder] = useState(()=> load("orders"));
  const [favorites, setFavorites] = useState(() => load("favorites"));

  //Auto save the data
  useEffect(()=>{
    localStorage.setItem("cart", JSON.stringify(cart));
  },[cart]);

  useEffect(()=>{
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);

const toggleFavorite = (id) =>
  setFavorites((prev) =>
    prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
  );

  const isFavorite = (id) => favorites.includes(id);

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
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, qty) =>
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item)),
    );

  const clearCart = () =>setCart([]);
  
  //new order from the cart
 const placeOrder = ({ fee, total, ...customer }) => {
  const newOrder = {
    orderNumber: "ORD-" + Date.now().toString().slice(-8),
    customer,          
    items: cart,
    subtotal,
    fee,
    total,             
    date: new Date().toLocaleString(),
    status: "Pending",
  };
  setOrder((prev) => [newOrder, ...prev]);
  setCart([]);
  return newOrder;
};

  //admin
  const updateOrderStatus=(orderNumber, status)=> setOrder((prev) =>prev.map((o) => (o.orderNumber === orderNumber? {...o, status}:o)));

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        updateQty,
        totalItems,
        subtotal,
        orders,
        placeOrder,updateOrderStatus,
        favorites, toggleFavorite, isFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
