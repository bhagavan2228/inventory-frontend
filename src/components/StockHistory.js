import { useEffect, useState } from "react";
import { getStockHistory } from "../api/productApi";
import "./StockHistory.css";

function StockHistory({ productId, onClose }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [productId]);

  const loadHistory = async () => {
    setLoading(true);
    const res = await getStockHistory(productId);
    setHistory(res.data);
    setLoading(false);
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h3>Stock History</h3>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>

      {loading ? (
        <p>Loading history...</p>
      ) : history.length === 0 ? (
        <p>No stock movements found.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Quantity</th>
              <th>Reason</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map(h => (
              <tr key={h.id}>
                <td className={h.type === "IN" ? "in" : "out"}>
                  {h.type}
                </td>
                <td>{h.quantity}</td>
                <td>{h.reason || "-"}</td>
                <td>{new Date(h.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StockHistory;
