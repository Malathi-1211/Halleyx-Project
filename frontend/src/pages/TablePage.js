import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

const INITIAL_ORDERS = [
  { id: 1, orderId: "ORD-0005", date: "Dec 02, 2025 4:10 PM", product: "Fiber Internet 300 Mbps", quantity: 1, price: 100.00, total: 100.00, status: "Pending", createdBy: "Mr. Michael Harris" },
  { id: 2, orderId: "ORD-0004", date: "Dec 01, 2025 6:14 AM", product: "5G Unlimited Mobile Plan", quantity: 1, price: 120.00, total: 120.00, status: "Pending", createdBy: "Mr. Ryan Cooper" },
  { id: 3, orderId: "ORD-0003", date: "Dec 03, 2025 12:11 AM", product: "Fiber Internet 1 Gbps", quantity: 2, price: 150.00, total: 300.00, status: "Completed", createdBy: "Mr. Michael Harris" },
  { id: 4, orderId: "ORD-0002", date: "Dec 05, 2025 01:44 AM", product: "Business Internet 500 Mbps", quantity: 1, price: 200.00, total: 200.00, status: "In progress", createdBy: "Ms. Olivia Carter" },
  { id: 5, orderId: "ORD-0001", date: "Dec 06, 2025 02:39 AM", product: "VoIP Corporate Package", quantity: 1, price: 95.00, total: 95.00, status: "Completed", createdBy: "Mr. Lucas Martin" },
];

const COUNTRIES = ["United States", "Canada", "Australia", "Singapore", "Hong Kong"];
const PRODUCTS = [
  "VoIP Corporate Package",
  "Business Internet 500 Mbps",
  "Fiber Internet 1 Gbps",
  "5G Unlimited Mobile Plan",
  "Fiber Internet 300 Mbps"
];
const STATUSES = ["Pending", "In progress", "Completed"];
const CREATED_BY = ["Mr. Michael Harris", "Mr. Ryan Cooper", "Ms. Olivia Carter", "Mr. Lucas Martin"];

export default function TablePage() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [menuOpen, setMenuOpen] = useState(null);
  const [toast, setToast] = useState(null);

  // 🔹 FETCH ORDERS FROM BACKEND
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(API_URL);
        if (res.data.length === 0) {
          setOrders(INITIAL_ORDERS);
        } else {
          setOrders(res.data);
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders(INITIAL_ORDERS);
      }
    };
    fetchOrders();
  }, []);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postal: "",
    country: "",
    product: "",
    quantity: 1,
    price: "",
    status: "",
    createdBy: "",
  });

  const resetForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      emailId: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      postal: "",
      country: "",
      product: "",
      quantity: 1,
      price: "",
      status: "",
      createdBy: "",
    });
  };

  useEffect(() => {
    if (editData) {
      setForm({
        ...editData,
        firstName: editData.firstName || "",
        lastName: editData.lastName || "",
        emailId: editData.emailId || "",
        price: editData.price || "",
      });
    } else {
      resetForm();
    }
  }, [editData]);

  const showToast = (msg) => {
     setToast(msg);
     setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
        const next = { ...prev, [name]: value };
        if (name === "quantity" || name === "price") {
           next.total = (next.quantity * next.price).toFixed(2);
        }
        return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editData) {
        // UPDATE
        const res = await axios.put(`${API_URL}/${editData.orderId}`, form);
        setOrders(orders.map((o) => (o.orderId === editData.orderId ? res.data : o)));
        showToast("Order updated successfully");
      } else {
        // CREATE
        const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
        const payload = {
          ...form,
          orderId: newOrderId,
          date: new Date().toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }),
        };
        const res = await axios.post(API_URL, payload);
        setOrders([res.data, ...orders]);
        showToast("Order created successfully");
      }
      setShowModal(false);
      setEditData(null);
    } catch (err) {
      console.error("Error saving order:", err);
      showToast("Error saving order");
    }
  };

  const handleDelete = async (orderId) => {
    try {
      await axios.delete(`${API_URL}/${orderId}`);
      setOrders(orders.filter((o) => o.orderId !== orderId));
      setMenuOpen(null);
      showToast("Order deleted successfully");
    } catch (err) {
      console.error("Error deleting order:", err);
      showToast("Error deleting order");
    }
  };

  const handleEdit = (order) => {
    setEditData(order);
    setShowModal(true);
    setMenuOpen(null);
  };

  return (
    <div style={container}>
      {/* TOAST */}
      {toast && <div style={toastStyle}>{toast}</div>}

      <div style={headerSection}>
        <div>
          <h2 style={titleStyle}>Customer Orders</h2>
          <p style={subtitleStyle}>View and manage customer orders and details</p>
        </div>
        {orders.length > 0 && (
          <div style={topActions}>
            <div style={searchContainer}>
              <input placeholder="Search" style={searchInput} />
              <span style={searchIcon}>🔍</span>
            </div>
            <button style={createBtn} onClick={() => { setEditData(null); setShowModal(true); }}>
              + Create order
            </button>
          </div>
        )}
      </div>

      <div style={subHeader}>
         <div style={tabStyle}>📊 Dashboard</div>
         <div style={{ ...tabStyle, ...activeTabStyle }}>📋 Table</div>
      </div>

      <div style={tableWrapper}>
        {orders.length > 0 ? (
          <table style={tableStyle}>
            <thead>
              <tr style={thRow}>
                <th style={th}>S.no</th>
                <th style={th}>Order ID</th>
                <th style={th}>Order date</th>
                <th style={th}>Product</th>
                <th style={th}>Quantity</th>
                <th style={th}>Unit price</th>
                <th style={th}>Total amount</th>
                <th style={th}>Status</th>
                <th style={th}>Created by</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, idx) => (
                <tr key={o.id} style={tr}>
                  <td style={td}>{idx + 1}</td>
                  <td style={{ ...td, fontWeight: "600", color: "#111" }}>{o.orderId}</td>
                  <td style={td}>{o.date}</td>
                  <td style={td}>{o.product}</td>
                  <td style={td}>{o.quantity}</td>
                  <td style={td}>$ {Number(o.price).toFixed(2)}</td>
                  <td style={td}>$ {Number(o.total).toFixed(2)}</td>
                  <td style={td}>
                    <span style={getStatusStyle(o.status)}>{o.status}</span>
                  </td>
                  <td style={td}>{o.createdBy}</td>
                  <td style={{ ...td, position: "relative" }}>
                    <button style={dotsBtn} onClick={() => setMenuOpen(menuOpen === o.orderId ? null : o.orderId)}>⋮</button>
                    {menuOpen === o.orderId && (
                      <div style={actionMenu}>
                          <div style={menuItem} onClick={() => handleEdit(o)}>✏️ Edit</div>
                          <div style={{ ...menuItem, color: "red" }} onClick={() => handleDelete(o.orderId)}>🗑️ Delete</div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
           <div style={emptyState}>
              <div style={emptyIconContainer}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="#bdc3c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 9H21" stroke="#bdc3c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 21V9" stroke="#bdc3c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 style={emptyTitle}>No Orders Yet</h3>
              <p style={emptySubtitle}>Click Create Order and enter your order information</p>
              <button style={createBtnLarge} onClick={() => { setEditData(null); setShowModal(true); }}>
                + Create order
              </button>
           </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <div style={modalHeader}>
              <h2 style={{ margin: 0 }}>{editData ? "Edit order" : "Create order"}</h2>
              <button style={closeBtn} onClick={() => setShowModal(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmit} style={formStyle}>
              <section style={formSection}>
                <h3 style={sectionTitle}>Customer Information</h3>
                <div style={grid2}>
                  <div style={field}>
                    <label style={fLabel}>First name *</label>
                    <input name="firstName" required value={form.firstName} onChange={handleChange} style={fInput} placeholder="First name" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Email id *</label>
                    <input name="emailId" type="email" required value={form.emailId} onChange={handleChange} style={fInput} placeholder="Email id" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Last name *</label>
                    <input name="lastName" required value={form.lastName} onChange={handleChange} style={fInput} placeholder="Last name" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Phone number *</label>
                    <input name="phone" required value={form.phone} onChange={handleChange} style={fInput} placeholder="Phone number" />
                  </div>
                  <div style={{ ...field, gridColumn: "span 2" }}>
                    <label style={fLabel}>Street Address *</label>
                    <input name="street" required value={form.street} onChange={handleChange} style={fInput} placeholder="Street Address" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>City *</label>
                    <input name="city" required value={form.city} onChange={handleChange} style={fInput} placeholder="City" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>State / Province *</label>
                    <input name="state" required value={form.state} onChange={handleChange} style={fInput} placeholder="State / Province" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Postal code *</label>
                    <input name="postal" required value={form.postal} onChange={handleChange} style={fInput} placeholder="Postal code" />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Country *</label>
                    <select name="country" required value={form.country} onChange={handleChange} style={fInput}>
                       <option value="">Select country</option>
                       {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
              </section>

              <section style={formSection}>
                <h3 style={sectionTitle}>Order Information</h3>
                <div style={grid2}>
                  <div style={{ ...field, gridColumn: "span 2" }}>
                    <label style={fLabel}>Choose product *</label>
                    <select name="product" required value={form.product} onChange={handleChange} style={fInput}>
                       <option value="">Choose product</option>
                       {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Quantity *</label>
                    <input name="quantity" type="number" min="1" required value={form.quantity} onChange={handleChange} style={fInput} />
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Unit price *</label>
                    <div style={{ position: "relative" }}>
                      <span style={currencyPrefix}>$</span>
                      <input name="price" type="number" step="0.01" required value={form.price} onChange={handleChange} style={{ ...fInput, paddingLeft: "25px" }} />
                    </div>
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Total amount *</label>
                    <div style={{ position: "relative" }}>
                      <span style={currencyPrefix}>$</span>
                      <input value={(form.quantity * form.price).toFixed(2)} readOnly style={{ ...fInput, paddingLeft: "25px", background: "#f9f9f9" }} />
                    </div>
                  </div>
                  <div style={field}>
                    <label style={fLabel}>Status *</label>
                    <select name="status" required value={form.status} onChange={handleChange} style={fInput}>
                       <option value="">Select status</option>
                       {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div style={{ ...field, gridColumn: "span 2" }}>
                    <label style={fLabel}>Created by *</label>
                    <select name="createdBy" required value={form.createdBy} onChange={handleChange} style={fInput}>
                       <option value="">Select person</option>
                       {CREATED_BY.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
              </section>

              <div style={modalFooter}>
                <button type="button" style={cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" style={submitBtn}>{editData ? "Update" : "Submit"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// 🔹 STYLES
const container = { padding: "30px", background: "#fff", minHeight: "100vh", position: "relative" };

const headerSection = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" };
const titleStyle = { margin: 0, fontSize: "24px", fontWeight: "700", color: "#333" };
const subtitleStyle = { margin: "5px 0 0 0", fontSize: "14px", color: "#666" };

const topActions = { display: "flex", gap: "15px", alignItems: "center" };
const searchContainer = { position: "relative", minWidth: "250px" };
const searchInput = { width: "100%", padding: "10px 35px 10px 15px", borderRadius: "20px", border: "1px solid #e0e0e0", fontSize: "14px", outline: "none" };
const searchIcon = { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#999" };

const createBtn = { background: "#4caf50", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px" };

const subHeader = { display: "flex", gap: "25px", borderBottom: "1px solid #eee", marginBottom: "20px", paddingBottom: "10px" };
const tabStyle = { fontSize: "14px", color: "#999", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", paddingBottom: "10px", transition: "0.2s" };
const activeTabStyle = { color: "#4caf50", borderBottom: "2px solid #4caf50", fontWeight: "600" };

const tableWrapper = { border: "1px solid #eee", borderRadius: "10px", overflow: "hidden", background: "#fff" };
const tableStyle = { width: "100%", borderCollapse: "collapse", textAlign: "left" };
const thRow = { background: "#f8f9fa", borderBottom: "1px solid #eee" };
const th = { padding: "15px", fontSize: "13px", fontWeight: "600", color: "#666" };
const tr = { borderBottom: "1px solid #eee", transition: "0.2s" };
const td = { padding: "15px", fontSize: "13px", color: "#444" };

const dotsBtn = { background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#666", padding: "5px" };

const actionMenu = { position: "absolute", right: "40px", top: "10px", background: "#fff", border: "1px solid #eee", borderRadius: "6px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", zIndex: 10, width: "100px" };
const menuItem = { padding: "8px 12px", fontSize: "12px", cursor: "pointer", transition: "0.2s" };

const modalOverlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, overflowY: "auto", padding: "20px" };
const modalContent = { background: "#fff", width: "100%", maxWidth: "800px", borderRadius: "12px", padding: "30px", position: "relative", alignSelf: "start" };
const modalHeader = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px", borderBottom: "1px solid #eee", paddingBottom: "15px" };
const closeBtn = { background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#999" };

const formStyle = { display: "flex", flexDirection: "column", gap: "25px" };
const formSection = { display: "flex", flexDirection: "column", gap: "15px" };
const sectionTitle = { margin: 0, fontSize: "16px", fontWeight: "600", color: "#333", borderLeft: "4px solid #4caf50", paddingLeft: "10px" };
const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" };
const field = { display: "flex", flexDirection: "column", gap: "6px" };
const fLabel = { fontSize: "12px", fontWeight: "600", color: "#555" };
const fInput = { padding: "10px", border: "1px solid #e0e0e0", borderRadius: "6px", fontSize: "14px", outline: "none" };
const currencyPrefix = { position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", fontSize: "14px", color: "#999" };

const modalFooter = { display: "flex", justifyContent: "flex-end", gap: "15px", marginTop: "10px", borderTop: "1px solid #eee", paddingTop: "20px" };
const cancelBtn = { padding: "10px 25px", border: "1px solid #4caf50", color: "#4caf50", background: "#fff", borderRadius: "6px", cursor: "pointer", fontWeight: "600" };
const submitBtn = { padding: "10px 25px", border: "none", background: "#4caf50", color: "#fff", borderRadius: "6px", cursor: "pointer", fontWeight: "600" };

const toastStyle = { position: "fixed", top: "20px", right: "20px", background: "#333", color: "#fff", padding: "12px 25px", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", zIndex: 2000, animation: "fadeIn 0.3s" };

const emptyState = { padding: "150px 0", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" };
const emptyIconContainer = { marginBottom: "10px" };
const emptyTitle = { margin: 0, fontSize: "20px", fontWeight: "700", color: "#333" };
const emptySubtitle = { margin: "0 0 15px 0", fontSize: "14px", color: "#777" };
const createBtnLarge = { ...createBtn, padding: "12px 30px", fontSize: "15px" };

const getStatusStyle = (status) => {
  let bg = "#f5f5f5", color = "#666";
  if (status === "Pending") { bg = "#fff9c4"; color = "#f9a825"; }
  if (status === "In progress") { bg = "#e3f2fd"; color = "#1976d2"; }
  if (status === "Completed") { bg = "#e8f5e9"; color = "#2e7d32"; }
  return { padding: "5px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", background: bg, color: color };
};