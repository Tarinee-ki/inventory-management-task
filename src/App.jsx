import React, { useState } from 'react';

// 1. Initial Mock Data
const INITIAL_PRODUCTS = [
  { id: 1, name: 'Ergonomic Chair', price: 250.00, stock: 15 },
  { id: 2, name: 'Mechanical Keyboard', price: 85.00, stock: 42 },
  { id: 3, name: 'Wireless Mouse', price: 45.00, stock: 110 },
  { id: 4, name: '4K Monitor', price: 399.00, stock: 8 },
];

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [command, setCommand] = useState('');
  const [logs, setLogs] = useState([]);

  // Formatter for Euro
  const formatEuro = (num) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(num);

  // Core Logic: Apply percentage change
  const applyChange = (percent, label) => {
    setProducts((prev) =>
      prev.map((p) => ({
        ...p,
        price: parseFloat((p.price * (1 + percent / 100)).toFixed(2)),
      }))
    );
    addLog(label);
  };

  const addLog = (text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLogs((prev) => [{ text, time }, ...prev].slice(0, 5));
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = command.toLowerCase().trim();
    
    // Regex to find any number followed by %
    const match = cmd.match(/(\d+)%/);
    
    if (cmd.includes('reset')) {
      setProducts(INITIAL_PRODUCTS);
      addLog("Reset to original values");
    } else if (match) {
      const val = parseInt(match[1], 10);
      const isDecrease = cmd.includes('decrease') || cmd.includes('lower') || cmd.includes('reduce');
      const percent = isDecrease ? -val : val;
      applyChange(percent, `${isDecrease ? 'Decreased' : 'Increased'} prices by ${val}%`);
    } else {
      alert("Command not recognised. Try 'increase price by 10%'");
    }
    setCommand('');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif', color: '#333' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '10px' }}>Inventory Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>Manage product pricing with natural language commands.</p>

      {/* Controls Area */}
      <div style={{ background: '#f8f9fa', padding: '24px', borderRadius: '12px', border: '1px solid #eee', marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <button 
            onClick={() => applyChange(10, "Increased prices by 10% (Quick Action)")}
            style={{ padding: '12px 20px', background: '#0066ff', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}
          >
            Increase price by 10%
          </button>

          <form onSubmit={handleCommand} style={{ display: 'flex', gap: '8px', flex: '1' }}>
            <input 
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder='e.g. "reduce prices by 5%" or "reset"'
              style={{ flex: '1', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', outline: 'none' }}
            />
            <button type="submit" style={{ padding: '12px 20px', background: '#333', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Run</button>
          </form>
        </div>
      </div>

      {/* Table Area */}
      <div style={{ border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#fcfcfc', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '16px', fontWeight: '600' }}>Product Name</th>
              <th style={{ padding: '16px', fontWeight: '600' }}>Price</th>
              <th style={{ padding: '16px', fontWeight: '600' }}>Stock Level</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '16px' }}>{p.name}</td>
                <td style={{ padding: '16px', fontWeight: '700', color: '#0066ff' }}>{formatEuro(p.price)}</td>
                <td style={{ padding: '16px', color: '#666' }}>{p.stock} units</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Log Area */}
      {logs.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ fontSize: '12px', textTransform: 'uppercase', color: '#999', letterSpacing: '1px' }}>Recent Activity</h3>
          {logs.map((log, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f9f9f9', fontSize: '14px' }}>
              <span>{log.text}</span>
              <span style={{ color: '#ccc' }}>{log.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}