function Dashboard() {
  return (
    <div style={{ padding: "30px", background: "#f4f5ff", minHeight: "100vh" }}>
      <h1 style={{ color: "#6C3BFF" }}>Shekh Finance Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <Card title="Total Customers" value="0" />
        <Card title="Today's EMI" value="₹0" />
        <Card title="Pending EMI" value="₹0" />
        <Card title="Collection" value="₹0" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,.08)",
      }}
    >
      <h3>{title}</h3>
      <h1 style={{ color: "#6C3BFF", marginTop: "10px" }}>{value}</h1>
    </div>
  );
}

export default Dashboard;