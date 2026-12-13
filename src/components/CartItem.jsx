import { useState } from "react";
import React from "react";
import { ListGroup, Button } from "react-bootstrap";

function CartItem({ item, onUpdateQty, onRemove }) {
  const handleDecrease = () => {
    if (item.qty <= 1) {
      onRemove(item.id);
    } else {
      onUpdateQty(item.id, item.qty - 1);
    }
  };

  return (
    <>
      <ListGroup.Item className="d-flex justify-content-between align-items-center cart-item">
        <div>


          <h3>{item.name}</h3>

          <small className="text-muted">
            ${Number(item.price).toFixed(2)} x {item.qty} = $
            {(Number(item.price) * item.qty).toFixed(2)}
          </small>
        </div>

        <div className="d-flex align-items-center justify-content-between gap-2 cart-increase-btns">
            <Button size="sm"  onClick={handleDecrease}>-</Button>
            <span>{item.qty}</span>
            <Button size="sm"  onClick={() => onUpdateQty(item.id, item.qty +1)}>+</Button>
        </div>
        <div>
            <Button size="sm" className="btn-remove" onClick={()=> onRemove(item.id)}>Remove</Button>
        </div>
      </ListGroup.Item>
    </>
  );
}

export default CartItem;
