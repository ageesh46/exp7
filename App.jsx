import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  const handleCalculate = () => {
    if (!income || !rent || !food || !transport || !others) {
      alert("⚠️ All fields are required!");
      return;
    }

    const inc = parseFloat(income);
    const r = parseFloat(rent);
    const f = parseFloat(food);
    const t = parseFloat(transport);
    const o = parseFloat(others);

    if (inc <= 0 || r < 0 || f < 0 || t < 0 || o < 0) {
      alert("❌ Please enter only positive values!");
      return;
    }

    const result = inc - (r + f + t + o);
    setBalance(result);

    if (result < 0) {
      setMessage("You are overspending!");
      setColor("red");
    } else {
      setMessage("Good job managing your expenses!");
      setColor("green");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4 text-primary">Budget Calculator</h2>

        <div className="mb-3">
          <label className="form-label">Monthly Income</label>
          <input
            type="number"
            className="form-control"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rent / EMI</label>
          <input
            type="number"
            className="form-control"
            value={rent}
            onChange={(e) => setRent(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Food Expenses</label>
          <input
            type="number"
            className="form-control"
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Transport Expenses</label>
          <input
            type="number"
            className="form-control"
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Other Expenses</label>
          <input
            type="number"
            className="form-control"
            value={others}
            onChange={(e) => setOthers(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={handleCalculate}>
          Calculate Balance
        </button>

        {balance !== null && (
          <div className="text-center mt-4">
            <h4 style={{ color: color }}>
              Remaining Balance: ₹{balance.toFixed(2)}
            </h4>
            <p style={{ color: color, fontWeight: "bold" }}>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
