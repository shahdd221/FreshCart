import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "../../context/UserContext";
import { jwtDecode } from "jwt-decode";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Payment() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userToken } = useContext(UserContext);

  async function getOrders() {
    try {
      const decoded = jwtDecode(userToken);
      const userId = decoded.id;
      const { data } = await axios.get(`${BASE_URL}/api/v1/orders/user/${userId}`);
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { getOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="section-title mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-box-open"></i>
          <h3>No orders yet</h3>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="row g-4">
          {orders.map(order => (
            <div key={order._id} className="col-12">
              <div className="bg-white rounded-3 p-4 shadow-sm">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                  <div>
                    <h6 className="fw-bold mb-1">Order #{order.id}</h6>
                    <small className="text-muted">
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        year: "numeric", month: "long", day: "numeric"
                      })}
                    </small>
                  </div>
                  <div className="d-flex gap-2 flex-wrap">
                    <span className={`badge ${order.isPaid ? "bg-success" : "bg-warning text-dark"}`}>
                      {order.isPaid ? "Paid" : "Pending Payment"}
                    </span>
                    <span className={`badge ${order.isDelivered ? "bg-success" : "bg-info"}`}>
                      {order.isDelivered ? "Delivered" : "Processing"}
                    </span>
                    <span className="badge bg-light text-dark border">
                      {order.paymentMethodType === "cash" ? "Cash on Delivery" : "Online Payment"}
                    </span>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  {order.cartItems?.slice(0, 4).map(item => (
                    <div key={item._id} className="col-3 col-md-1">
                      <img
                        src={item.product.imageCover}
                        alt={item.product.title}
                        style={{ width: "100%", aspectRatio: "1", objectFit: "contain", borderRadius: 8, background: "#f8f8f8", padding: 4 }}
                      />
                    </div>
                  ))}
                  {order.cartItems?.length > 4 && (
                    <div className="col-3 col-md-1 d-flex align-items-center justify-content-center bg-light rounded-3">
                      <span className="fw-bold text-muted">+{order.cartItems.length - 4}</span>
                    </div>
                  )}
                </div>

                <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                  <span className="text-muted">{order.cartItems?.length} item(s)</span>
                  <span className="fw-bold fs-5" style={{ color: "#0aad0a" }}>
                    {order.totalOrderPrice} EGP
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
