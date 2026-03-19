import { useNavigate } from "react-router-dom";

function CreateOrder() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px" }}>
      <h2>Create Order</h2>

      <input placeholder="Product name" style={input} />
      <input placeholder="Price" style={input} />

      <br />

      <button style={btn} onClick={() => navigate("/table")}>
        Save Order
      </button>
    </div>
  );
}

export default CreateOrder;

const input = {
  display: "block",
  margin: "10px 0",
  padding: "8px",
  width: "250px",
};

const btn = {
  marginTop: "20px",
  padding: "10px 20px",
  background: "blue",
  color: "#fff",
  border: "none",
};