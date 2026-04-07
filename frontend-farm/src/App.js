import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      <h1>Produk Peternakan</h1>
      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>Harga: {p.price}</p>
          <p>Stock: {p.stock}</p>
        </div>
      ))}
    </div>
  );
}

export default App;