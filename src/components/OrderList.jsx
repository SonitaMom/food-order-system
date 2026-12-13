import { useState, useEffect } from "react";
import { useCart } from "./CartContext";
import OrderDetails from "./OrderDetails";
import { Container, Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import "../styles/order.css";
import Footer from "./Footer";

const STATUS = ["Pending", "Preparing", "Completed", "Cancelled"];

function OrderList() {
  const { orders, updateOrderStatus } = useCart();
  const [filter, setFilter] = useState("All");
  const [selectedNo, setSelectedNo] = useState(null);
  const [adminMode, setAdminMode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const count = (s) => orders.filter((o) => o.status === s).length;
  const visible =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  const selected =
    visible.find((o) => o.orderNumber === selectedNo) || visible[0] || null;

  return (
    <>
    <Container className="order-page">
      <div className="d-flex align-items-center justify-content-between flex-wrap mb-3">
        <div>
          <h2>Order History</h2>
          <small>{orders.length} orders</small>
        </div>
        <div className="cus-admin-mode">
          <Button
            className={!adminMode ? "active" : ""}
            onClick={() => setAdminMode(false)}
          >
            Customer
          </Button>
          <Button
            className={adminMode ? "active" : ""}
            onClick={() => setAdminMode(true)}
          >
            Admin Demo
          </Button>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-start gap-3 flex-wrap">
        {["All", ...STATUS].map((s) => (
          <Button
            key={s}
            className={`filter-pill ${filter === s ? "active" : ""}`}
            onClick={() => setFilter(s)}
          >
            {s}{" "}
            <span className="pill-count">
              {s === "All" ? orders.length : count(s)}
            </span>
          </Button>
        ))}
      </div>

      <div className="order-layout">
        <div className="order-list-items">
          {visible.length === 0 && <p className="text-muted">No orders.</p>}
          {visible.map((o) => (
            <div
              key={o.orderNumber}
              className={`order-card ${selected?.orderNumber === o.orderNumber ? "selected" : ""}`}
              onClick={() => {
                setSelectedNo(o.orderNumber);
                setShowModal(true);
              }}
            >
              <div className="d-flex justify-content-between">
                <strong>{o.orderNumber}</strong>
                <span className={`status-badge ${o.status.toLowerCase()}`}>
                  {o.status}
                </span>
              </div>
              <small className="text-muted">{o.date}</small>
              <div className="d-flex justify-content-between">
                <small>
                  {o.items.reduce((s, i) => s + i.qty, 0)} items
                </small>
                <strong>${o.total.toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>

        {/* desktop: side panel */}
        {!isMobile && (
          <OrderDetails
            order={selected}
            adminMode={adminMode}
            onStatusChange={updateOrderStatus}
          />
        )}
      </div>

      {/* mobile: popup */}
      {isMobile && (
        <Modal
          show={showModal && !!selected}
          onHide={() => setShowModal(false)}
          centered
          scrollable
        >
          <Modal.Header closeButton>
            <Modal.Title>Order Details</Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-0" >
            <OrderDetails
              order={selected}
              adminMode={adminMode}
              onStatusChange={updateOrderStatus}
            />
          </Modal.Body>
        </Modal>
      )}
    </Container>
     <Footer/>
     </>
  );
}

export default OrderList;