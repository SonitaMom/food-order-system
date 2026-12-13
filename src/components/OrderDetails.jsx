import { DELIVERY_FEE } from "../data/foods";
const STEPS = ["Pending", "Preparing", "Completed"];

function OrderDetails({ order, adminMode, onStatusChange, onBack }) {
  if (!order) {
    return <div className="order-detail text-muted">Select an order.</div>;
  }

  const cancelled = order.status === "Cancelled";
  const stepIndex = STEPS.indexOf(order.status);
  const subtotal =
  order.subtotal ??
  order.items.reduce((s, i) => s + i.price * i.qty, 0);
const fee = order.fee ?? DELIVERY_FEE;
const grand = order.total ?? subtotal + fee;


 
    return (
  <div className="order-detail">
    <div className="d-flex justify-content-between">
      <div>
        <small className="text-muted">Order Details</small>
        <h3>{order.orderNumber}</h3>
        <small className="text-muted">Placed {order.date}</small>
      </div>
      <span className={`status-badge ${order.status.toLowerCase()}`}>
        {order.status}
      </span>
    </div>

    {/* Progress step */}
    {!cancelled && (
      <div className="stepper my-4">
        {STEPS.map((s, i) => (
          <div key={s} className={`step ${i <= stepIndex ? "done" : ""}`}>
            <div className="dot">{i + 1}</div>
            <small>{s}</small>
          </div>
        ))}
      </div>
    )}

    {/* Items */}
    <h6 className="text-muted">ITEMS</h6>
    {order.items.map((i) => (
      <div
        key={i.id}
        className="d-flex justify-content-between border-bottom py-2"
      >
        <div>
          <strong>{i.name}</strong>
          <div>
            <small className="text-muted">
              ${Number(i.price).toFixed(2)} x {i.qty}
            </small>
          </div>
        </div>
        <strong>${(i.price * i.qty).toFixed(2)}</strong>
      </div>
    ))}

    {/* Totals */}
    <div className="text-end mt-3">
      <div>Subtotal : ${subtotal.toFixed(2)}</div>
      <div>Delivery Fee : ${fee.toFixed(2)}</div>
      <h4 className="grand-total">Grand Total ${grand.toFixed(2)}</h4>
    </div>

    {/* Customer info */}
    <div className="info-grid mt-3 pt-3 border-top">
      <div>
        <small className="text-muted">Customer</small>
        <div>{order.customer.name}</div>
      </div>
      <div>
        <small className="text-muted">Delivery Address</small>
        <div>{order.customer.address}</div>
      </div>
      <div>
        <small className="text-muted">Phone</small>
        <div>{order.customer.phone}</div>
      </div>
      <div>
        <small className="text-muted">Payment</small>
        <div>{order.customer.payment}</div>
      </div>
      {order.customer.note && (
        <div>
          <small className="text-muted">Order Note</small>
          <div>{order.customer.note}</div>
        </div>
      )}
    </div>

    {/* Admin */}
    {adminMode && (
      <div className="mt-3 pt-3 border-top admin-status">
        <label className="me-2">Change status :</label>
        <select
          value={order.status}
          onChange={(e) => onStatusChange(order.orderNumber, e.target.value)}
        >
          {["Pending", "Preparing", "Completed", "Cancelled"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
    )}
  </div>
);
}

export default OrderDetails;
