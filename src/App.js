import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./features/cart/cartSlice";

function App() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = useSelector((state) => state.cart.total);

  const products = [
    { id: 1, name: "Shirt", price: 500 },
    { id: 2, name: "Jeans", price: 1200 },
    { id: 3, name: "Shoes", price: 2000 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>?? Shopping Cart</h1>

      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id}>
          {product.name} - ?{product.price}{" "}
          <button onClick={() => dispatch(addItem(product))}>Add</button>
        </div>
      ))}

      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            {item.name} - ?{item.price}{" "}
            <button onClick={() => dispatch(removeItem(item.id))}>
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Total: ?{total}</h2>
    </div>
  );
}

export default App;
